# Kapitelplan Unter Null (lineare Funktionen)

Stand 2026-12-28: Name und Welt hat der Autor bestätigt. **Alle vier Kapitel sind gebaut.** „Funkstille“ hat der Autor gesichtet und für gut befunden (2026-12-28), die übrigen drei noch nicht. Was gebaut wurde, steht in den READMEs der Kapitel; wo sie von diesem Plan abweichen, gelten sie. Das Spiel bleibt linear (Autor, 2026-12-28). Schwierigkeit der Entscheidungen: erst einmal so lassen, beim ersten Mal darf man auch schätzen (Autor). Regeln der Kapitel: `spiele-kapitelmuster.md`. Schwesterspiel zu quadratischen Funktionen: `mondspiele-kapitelplan.md`.

LF = `analysis__lineare-funktionen__NN`.

## Idee

Das Forschungs-U-Boot Nautika meldet sich nicht mehr. Du sitzt im Leitstand des Rettungsschiffs, siehst Sonar, Tiefenmesser und Funksprüche und sagst der Crew, was wann zu tun ist.

- **Die Wasseroberfläche ist die x-Achse.** Tiefen sind negativ, alles über Wasser ist positiv, Eintauchen und Auftauchen sind Nullstellen.
- **Über Wasser spielt mit:** Der Kran setzt die Rettungskapsel von +12 m aus ein, der Hubschrauber kommt aus +240 m herunter.
- **Nicht immer Höhe über Zeit:** Dieselbe Mathematik erscheint in vier Zusammenhängen.

| waagerecht | senkrecht | Kapitel |
|---|---|---|
| Zeit | Höhe zum Meeresspiegel | Funkstille, Das Rendezvous, Auftauchen |
| Zeit | Luftvorrat in Prozent | Die Luft wird knapp |
| Tiefe | Wasserdruck | Funkstille (kleine Frage) |
| waagerechte Entfernung | Höhe des Hubschraubers | Auftauchen |

## Figuren

| Figur | Rolle |
|---|---|
| Kapitänin Brandt | leitet den Einsatz, stellt die großen Fragen |
| Sina | Sonar und Funk, liefert Messwerte |
| Mats | steuert Kran und Kapsel, ungeduldig. Rät vor jeder Entscheidung zu dem Wert, der aus dem naheliegenden Fehler folgt, nennt dabei aber einen richtigen ersten Schritt und was er weglässt (Autor, 2026-12-28) |
| Dr. Okafor | an Bord des U-Boots, meldet Luft und Druck |

Tipp: „Leitstand fragen“. Die gekaufte Lösung liefert die Navigatorin.

## Entscheidungen

Vorgabe des Autors: Die Entscheidung ist möglichst die schwierigste Aufgabe ihres Abschnitts. Deshalb verlangt jede **mindestens zwei Schritte**, und kein Zwischenschritt wird vorher vollständig abgefragt. Die Fragen davor üben die Werkzeuge an anderen Zahlen.

| Stufe | Kapitel | Entscheidung 1 | Ereignis → Entscheidung 2 | Checks |
|---|---|---|---|---|
| Der Abstieg | Funkstille | In welcher Minute muss spätestens der Notruf raus? | Die Strömung treibt das Boot weg, die Hilfe kommt später → Wie viele Suchboote? | 01, 04, 05, 06, 09 |
| | Die Luft wird knapp | Wie viel Luft darf die Besatzung je Stunde höchstens verbrauchen? (geändert, siehe README) | Leck oder Ersatztank → Wann wird umgeschaltet? | 03, 05, 07, 09, 10 |
| Der Grund | Das Rendezvous | Wann startet die Kapsel, damit sich beide genau in der richtigen Tiefe treffen? | Das U-Boot sinkt wieder → Wie schnell muss die Kapsel mindestens sein? | 02, 05, 07, 08, 10 |
| | Auftauchen | Welches Tempo ist nötig, wenn unterwegs ein Halt Pflicht ist? | Eine Bohrinsel oder Wolke ist im Weg → In welcher Entfernung beginnt der Hubschrauber den Sinkflug? | 05, 08, 09, 10 |

### Beispielzahlen (in Python nachgerechnet)

| Entscheidung | Rechnung | Naheliegender Fehler |
|---|---|---|
| Notruf | Sichtungen (4 min, −86 m) und (9 min, −176 m): f(t) = −18t − 14. Grund bei −742 m nach 40,44 min, 6 min Vorwarnung: spätestens Minute 34 | Vorwarnung vergessen: Minute 40 |
| Suchboote | Abdrift 1,5 km/h. Nach 2 h Radius 3 km, 28,3 km²; nach 5 h Radius 7,5 km, 176,7 km². Ein Boot schafft 20 km²: 9 Boote | 2,5-fache Zeit, also 2,5-fache Fläche: 4 Boote |
| Ankunft der Kapsel | f(t) = −0,3t + 92, Reserve 10 %, Andocken 35 min: Minute 238 | bis 0 % gerechnet: Minute 306 |
| Luft sparen | Leck: f(t) = −0,5t + 79. Sparbetrieb −0,2 je Minute, bei Minute 230 noch 10 %: g(t) = −0,2t + 56. Schnittpunkt 76,67: spätestens Minute 76 | sparen, wenn 10 % erreicht sind: Minute 138 |
| Start der Kapsel | U-Boot steigt von −620 m mit 4 m/min, ist nach 30 min bei −500 m. Die Kapsel braucht von +12 m aus mit 24 m/min 21,33 min: Start nach 8,67 min | gleichzeitig losfahren |
| Mindesttempo | U-Boot sinkt von −512 m mit 7 m/min und darf nicht unter −680 m: 24 min. Kapsel bei −95 m: 585 m in 24 min, also 24,4 m/min | bis zum heutigen Ort des U-Boots: 17,4 m/min |
| Auftauchen | Luft von 38 % auf 10 % mit 0,7 je Minute: 40 min, davon 8 min Halt. 680 m in 32 min: 21,25 m/min | Halt vergessen: 17 m/min |
| Sinkflug | Von +240 m auf +15 m über der Kapsel. Der Mast bei 300 m Entfernung verlangt 65 m Höhe. Mit Steigung 0,125 wären es dort nur 52,5 m, nötig ist 1/6: Beginn bei 1 350 m | übliche Steigung: 1 800 m |

**Suchgebiet:** Es ist die einzige quadratische Stelle im Spiel. Der Radius wächst linear, die Fläche nicht. Die Formel für den Kreis steht in den Unterlagen.

## Fragen

**Das Szenario führt, nicht die Checkliste** (Autor, 2026-12-28): Checks werden nicht schematisch abgearbeitet. Steigung, Nullstelle oder Schnittpunkt dürfen mehrfach und gemischt vorkommen, wo die Szene sie braucht. Die Tabelle ist ein Vorschlag, beim Bau darf sie sich ändern.

Je Kapitel acht, vier vor jeder Entscheidung (Autor, 2026-12-28; die Tabelle nennt nur den ersten Entwurf), davon zwei oder drei große. Die erste ist immer Ablesen oder kurzes Einsetzen.

| Kapitel | vor Entscheidung 1 | vor Entscheidung 2 |
|---|---|---|
| Funkstille | Tiefe aus dem Protokoll ablesen · **Zuordnung:** Welche Sonarspuren sinken gleichmäßig (U-Boot), welche nicht (Wal, Schwarm)? · Gleichung aus der Tabelle · Druck in einer Tiefe (1 bar an der Oberfläche, 1 bar mehr je 10 m) | Radius nach einer Stunde · **linear oder quadratisch:** Radius, Umfang, Fläche und Tiefe den beiden Arten zuordnen · Fläche nach der ersten Zeit |
| Die Luft wird knapp | Vorrat am Anfang ablesen · Gleichung aus dem Graphen · Vorrat zu einem Zeitpunkt · Zeitpunkt zu einem Vorrat (**umformen**) | neuer Verbrauch aus zwei Messungen · neue Gleichung · Reicht es ohne Sparen? |
| Das Rendezvous | Wann taucht die Kapsel ins Wasser ein? · **Zuordnung:** Funksprüche zu Graphen · Tiefe des U-Boots · Wann und wo treffen sie sich, wenn beide sofort starten? (**umformen**) | neue Gleichung des U-Boots · Abstand zu einem Zeitpunkt · **Welche Kapseln holen es nie ein?** (parallel oder langsamer) |
| Auftauchen | Höhe nach einigen Minuten bei festem Tempo · Luft bei einem Tempo · zwei Tauchpläne vergleichen: Welcher ist wann oben? (**umformen**) · Höhe zu einem Zeitpunkt | Steigung des üblichen Sinkflugs · Höhe über dem Mast · Gleichung durch zwei Punkte |

## Gleichungsumformer

Vorbild ist das Formelblatt der Finanzmathematik (`planspiele/nachspielzeit-gemeinsam/formelblatt.js`), aber für Gleichungen mit Zahlen.

- **Aufstellen muss man selbst:** beide Seiten eintragen, zum Beispiel links −18t − 14, rechts −742.
- **Umformen:** Man wählt die Rechenart und tippt Zahl oder t-Glied ein (+ 14, + 4t, : (−18)). Der Umformer führt den Schritt auf beiden Seiten aus und schreibt ihn mit Strich daneben, wie im Heft.
- **Ungünstige Schritte sind erlaubt,** auch erst durch 18 zu teilen. Zurück geht immer.
- Steht t allein, wird der Wert zum Knopf und lässt sich in die Antwort setzen. Fällt t weg (parallele Geraden), bleibt eine falsche Aussage stehen, und man muss sie deuten.
- In den „Mondspielen“ kommen die quadratischen Schritte dazu.

Dazu Diagramm mit eigenem Graphen (m und b eintragen, er wird mitgezeichnet) und der Taschenrechner.

## Wechselnde Fälle

| Kapitel | Was wechselt |
|---|---|
| Funkstille | Ankunft der Hilfe früher oder später als geplant (Zahl der Boote kleiner oder größer) |
| Die Luft wird knapp | Leck, oder ein Ersatztank geht auf und der Sparbetrieb darf enden |
| Das Rendezvous | U-Boot steigt zuerst und sinkt dann, oder umgekehrt |
| Auftauchen | Bohrinsel (steilerer Sinkflug) oder Wolke (flacherer Sinkflug) im Weg |

## Auswahl

| Stufe | Objekte | Größenordnung |
|---|---|---|
| Der Abstieg | U-Boote: Seepferd, Nautika, Leviathan | Küste (um 100 m), Hang (um 700 m), Tiefsee (um 4 000 m) |
| Der Grund | Rettungskapseln: Boje, Glocke, Lot | kleine, mittlere, große Tiefe |

Der Name des vermissten Boots im Text richtet sich nach der Wahl.

## Orte und Läufe

| Stufe | Ort | Lauf |
|---|---|---|
| Der Abstieg | Leitstand, Bildschirme, durch das Fenster türkisblaues Wasser | Das Boot sinkt neben dem Graphen, das Licht nimmt ab; Suchgebiet wächst als Kreis |
| Der Grund | Tiefsee, Scheinwerferkegel, leuchtende Tiere | Kapsel und U-Boot als zwei Lichter, daneben ihre Geraden; beim Auftauchen wird es wieder hell |

Startseite: Man scrollt von der Oberfläche in die Tiefe, am Rand läuft der Tiefenmesser mit.

**Ton:** Es geht um Rettung, aber niemand stirbt. Bei schlechter Entscheidung greift ein Notplan, und die Crew ist genervt.

## Offen

- Zahl der Kapitel und Figuren.
- Gleichmäßiges Sinken und gleichmäßiger Verbrauch sind Vereinfachungen, einmal offen im Spiel benannt.
