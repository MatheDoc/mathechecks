# Kapitelplan Zenit (quadratische Funktionen)

Stand 2026-12-28: **Entwurf zum Gegenlesen, noch nichts gebaut.** Regeln der Kapitel: `spiele-kapitelmuster.md`. Schwesterspiel zu linearen Funktionen, dort auch der Gleichungsumformer: `unter-null-kapitelplan.md`.

QF = `analysis__quadratische-funktionen__NN`.

## Idee

Du gehörst zum Team Zenit beim Festival der Nachtfeuer. Eine Feuerwerksbombe soll am höchsten Punkt platzen, denn nur dort steht sie einen Moment still und der Stern wird rund. **Der Scheitelpunkt ist der Augenblick, auf den alle warten.**

Gerechnet wird mit h(t) = −5t² + v·t + h₀ (Erdbeschleunigung rund 10 m/s², ohne Luftwiderstand; im Spiel einmal offen benannt). Es geht nur um Flugbahnen und Zeitpunkte, nie um Bau oder Inhalt von Feuerwerk.

## Figuren

| Figur | Rolle |
|---|---|
| Mila | Regie, stellt die großen Fragen |
| Tarek | Abschuss, liefert Messwerte und Videos |
| Frau Ostermann | Sicherheit, erlaubt nichts ohne Rechnung |
| Juri | Musik. Rät vor jeder Entscheidung zu dem Wert, der aus dem naheliegenden Fehler folgt |

## Entscheidungen

Wie in „Unter Null“: jede mindestens zwei Schritte und die schwierigste Aufgabe ihres Abschnitts.

| Stufe | Kapitel | Entscheidung 1 | Ereignis → Entscheidung 2 | Checks |
|---|---|---|---|---|
| Seebühne | Genau oben | In welcher Sekunde der Musik wird abgeschossen, damit die Bombe genau auf den Schlussakkord im höchsten Punkt platzt? | Drohnen steigen mit auf → Wann platzt die zweite Bombe, im Fallen und im richtigen Abstand über den Drohnen? | 01, 05, 07, 08, 09 |
| | Die Sperrzone | Wie tief wird die Sperrzone, damit sie möglichst groß ist und die Vorschrift einhält? | Abschuss am Hang → Wo schlägt ein Blindgänger auf? | 08, 10, 11, 12 |
| Hafenbrücke | Goldregen | Wie lang ist das Seil im Bogen, wenn darunter noch ein Schiff durchpasst? | Ein schräges Seil → An welcher Stelle des Bogens wird es befestigt? | 02, 03, 06, 08, 11 |
| | Das Finale | Wo ist zwischen Komet und Laserstrahl am meisten Platz? | Zweiter Komet von der anderen Seite → Wo treffen sie sich? | 04, 08, 09, 10, 12 |

### Beispielzahlen (in Python nachgerechnet)

| Entscheidung | Rechnung | Naheliegender Fehler |
|---|---|---|
| Abschuss | h(t) = −5t² + 47t: Scheitel nach 4,7 s in 110,45 m. Akkord bei Sekunde 48: Abschuss bei 43,3 | Zeit bis zum Boden (9,4 s): 38,6 |
| Zweite Bombe | −5t² + 52t + 12 soll 40 m über den Drohnen 4t + 30 liegen: −5t² + 48t − 58 = 0, t = 1,42 oder 8,18. Im Fallen: 8,18 s | erste Lösung der pq-Formel: 1,42 s |
| Sperrzone | 340 m Band und ein 10 m breites Tor, Ufer offen: A(x) = x(350 − 2x), größter Wert bei 87,5 m. Vorschrift: mindestens 95 m tief. Dann ist 95 m am besten (15 200 m²) | Scheitel ohne Vorschrift: 87,5 m; Quadrat: 116,7 m |
| Blindgänger | Scheitel (50 \| 112), Start in 12 m Höhe: a = −0,04. Hang abwärts y = −0,3x + 7: 108,6 m; aufwärts y = 0,3x + 7: 93,8 m | Symmetrie: 100 m |
| Seil im Bogen | Bogen y = −0,008x(x − 120). Schiff 6,5 m, Goldregen 9 m lang: Seil in 15,5 m Höhe, 81,5 m lang | Dreieck statt Bogen: 55,4 m |
| Schräges Seil | Mast (0 \| 6), Seil durch (40 \| 14): y = 0,2x + 6. Schnitt mit dem Bogen bei 8,7 und 86,3; gesucht ist der rechte | der linke Schnittpunkt |
| Größter Abstand | Komet −0,02x² + 2,8x + 4, Strahl 0,6x + 14: Differenz hat ihren Scheitel bei 55 m (Abstand 50,5 m) | Scheitel des Kometen: 70 m |
| Treffpunkt | Zweiter Komet mit Scheitel (110 \| 93) und Start (170 \| 3): a = −0,025. Treffen bei 96,2 m in 88,3 m Höhe | Mitte zwischen den Scheiteln: 90 m |

## Fragen

**Das Szenario führt, nicht die Checkliste** (Autor, 2026-12-28): Checks werden nicht schematisch abgearbeitet. pq-Formel, Scheitelpunkt oder Schnittpunkt dürfen mehrfach und gemischt vorkommen, wo die Szene sie braucht. Die Tabelle ist ein Vorschlag, beim Bau darf sie sich ändern. Vor jeder Entscheidung stehen vier Fragen (Standard im Kapitelmuster); vor Entscheidung 2 kommt also jeweils noch eine leichte dazu.

| Kapitel | vor Entscheidung 1 | vor Entscheidung 2 |
|---|---|---|
| Genau oben | Höhe nach 2 s · **linear, quadratisch oder keins von beiden:** Messreihen von Bombe, Drohne und Rauch zuordnen · Wann fällt ein Blindgänger ins Wasser? · Wann ist sie genau in einer bestimmten Höhe? (zwei Lösungen) | größte Höhe vom Dach aus · Gleichung der Drohnen · Höhenabstand zu einem Zeitpunkt |
| Die Sperrzone | Länge der Seite bei gegebener Tiefe · Fläche dazu · Term A(x) · Bei welcher Tiefe bleibt keine Fläche? | a aus Scheitel und Startpunkt · Höhe über einem Zelt · Gleichung des Hangs |
| Goldregen | höchster Punkt ablesen · **Zuordnung:** Welche Gleichungen beschreiben diesen Bogen (drei Formen)? · a bestimmen · Höhe an einer Stelle | Seilgleichung · Seilhöhe unter der Bogenmitte · **Zuordnung:** Bögen und Gleichungen anderer Brücken |
| Das Finale | Höhe des Kometen · Abstand zum Strahl an einer Stelle · Differenzfunktion · Wo kreuzt der Komet den Strahl? | Wertetabelle des zweiten Kometen ergänzen · Normalform aus der Scheitelpunktform · Scheitel des ersten Kometen |

## Gleichungsumformer

Derselbe wie in „Unter Null“, dazu quadratische Schritte:

- alles auf eine Seite bringen, durch den Faktor vor x² teilen,
- dann wählen: **pq-Formel, Wurzel ziehen oder Ausklammern**. Der Umformer nimmt nur, was zur Form passt, und sagt sonst, was stört („Vor x² steht noch −5“).
- Bei zwei Lösungen zeigt er beide. Welche passt, entscheidet man selbst.

## Wechselnde Fälle

| Kapitel | Was wechselt |
|---|---|
| Genau oben | Abschuss vom Dach (h₀ positiv) oder vom tief liegenden Ponton (negativ); Platzen im Steigen oder im Fallen |
| Die Sperrzone | Vorschrift greift oder nicht; Hang aufwärts oder abwärts |
| Goldregen | Seil steigt oder fällt |
| Das Finale | beide Kometen mit gleichem a (die Gleichung wird linear) oder verschiedenem a |

## Auswahl

| Stufe | Objekte | Größenordnung |
|---|---|---|
| Seebühne | Bomben: Päonie, Palme, Trauerweide | rund 80, 150, 250 m hoch |
| Hafenbrücke | Kanalbrücke, Eisenbahnbrücke, Hafenbrücke | rund 30, 120, 300 m Spannweite |

## Orte und Läufe

| Stufe | Ort | Lauf |
|---|---|---|
| Seebühne | See, Berge als Schatten, Publikum mit Handylichtern | Die Bombe steigt neben ihrem Graphen und platzt zum gewählten Zeitpunkt: im Scheitel rund, sonst verwischt |
| Hafenbrücke | Stadt am Wasser, beleuchteter Brückenbogen, Spiegelungen | Goldregen am gewählten Seil; Kometen ziehen ihre Parabeln an den Himmel |

## Offen

- Sperrzone: Der Scheitel ist die Lösung nur, solange er die Vorschrift erfüllt. Gewollt schwer, beim Bau prüfen, ob es verständlich bleibt.
- Kein Bezug zur Wirtschaft vorgesehen.
