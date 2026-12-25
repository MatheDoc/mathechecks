# Kapitelplan Außenposten (Umbau auf das Kapitelmuster)

Stand 2026-12-25, mit dem Autor abgestimmt („Sieht gut aus“). Galt für den Umbau des alten Spiels (`planspiele/aussenposten/`, neun Kapitel, 20 Entscheidungen). Regeln der Kapitel: `spiele-kapitelmuster.md`. Wer beim Bauen etwas Besseres findet, schlägt es vor.

**Stand der Umsetzung:** „Zwei Funksprüche“ mit Spielrahmen, Startseite und gemeinsamem Ordner gebaut am 2026-12-25 (`planspiele/aussenposten-1/`), „Jede Tonne zählt“, „Strandgut“ und „Alles muss raus“ am selben Tag, Sichtung durch den Autor bei allen vieren offen. Am 2026-12-25 hat das neue Spiel das alte ersetzt; das alte ist gelöscht und steht noch in Git (letzter Stand: Commit `fa1ba703`).

Checks stehen hier mit ihrem Schlagwort aus `_data/checks.json`, alle aus dem Lernbereich `mehrstufige-produktionsprozesse`: Diagramm ↔ Matrizen (01), Dritte Matrix berechnen (02), Input, Output, Lager (03), MPP-Kennzahlen (04), Lagerräumung optimieren (05), Lagerräumung Parameter (06). Matrizenrechnung und lineare Gleichungssysteme sind Voraussetzung, gerechnet wird mit dem Werkzeug.

## Ein Planspiel, vier Kapitel, je zwei Entscheidungen

| Stufe | Kapitel (`key`) | Entscheidung 1 | Ereignis → Entscheidung 2 | Checks |
|---|---|---|---|---|
| **Mondwerft** (vom Auftrag zum Rohstoff) | Zwei Funksprüche (`funksprueche`) | Wie viel Erz, Eis und Silikat wird nachbestellt? | Meteorit trifft ein Lager oder das Mengenverhältnis ändert sich → Wie viele Pakete höchstens zusagen? | Diagramm ↔ Matrizen; Dritte Matrix berechnen (nur $RE$); Input, Output, Lager |
| | Jede Tonne zählt (`tonne`) | Mindestpreis für ein Labormodul nennen, bevor das Angebot aufgedeckt wird | Fracht wird teurer oder billiger → Wie viele Träger, Zellen und Paneele zukaufen? | MPP-Kennzahlen |
| **Asteroidengürtel** (vom Rohstoff zum Produkt) | Strandgut (`strandgut`) | Welche Modulsorte eines Wracks öffnen, und wie viele davon? | Wasser wird knapp → Wie viele fremde Kerne und Ringe einschmelzen? | Dritte Matrix berechnen (beide Inversen) |
| | Alles muss raus (`abflug`) | Mit welchem Bauprogramm werden die Tanks leer und bringt die Ladung am meisten? | Die Kolonie stellt eine Bedingung → Programm nennen oder absagen | Lagerräumung optimieren; Lagerräumung Parameter |

Die Stufen trennt die Rechenrichtung: vorwärts mit den Produktionsmatrizen, rückwärts mit Inverser und Gleichungssystem.

**Auswahl am Anfang** (in beiden Kapiteln einer Stufe dieselbe):

- Mondwerft: Observatorium Farside, Basis Tycho, Siedlung Kepler, wie im Prototyp. Gewählt wird die Station, die den Auftrag gibt.
- Asteroidengürtel: Gaspra, Ida, Vesta. Echte Asteroiden mit deutlich wachsender Größe, sie bestimmen, wie viele Module es werden.

## Die Kapitel

### Zwei Funksprüche

Der Prototyp `docs/prototypen/aussenposten-funksprueche/` zieht ins Spiel um und eröffnet es. Ablauf, 18 Fälle je Station, Wertung und Ausfall des Matrizenrechners bleiben (dortige README).

- **Neu:** eine weitere Variante der ersten, kleinen Frage. Im Rechner fehlt eine Spalte von $ZE$, die drei Zahlen werden aus dem Diagramm übertragen. Bis dahin darf diese Spalte nirgends stehen, auch nicht in den Matrizen unter dem Diagramm. Gebaut wie am 2026-12-25 mit dem Autor abgestimmt: Der Tipp sagt, dass ein fehlender Pfeil eine 0 bedeutet, und Spalten mit einer 0 kommen vor.

### Jede Tonne zählt

- **Entscheidung 1:** Der Auftrag enthält Wohnmodule zu einem festen Preis und Labormodule, deren Preis gesucht ist. Fälle: Wohnmodule mit Überschuss oder mit Verlust, Fixkosten fallen durch den Auftrag an oder ohnehin. Danach wird das Angebot aufgedeckt (Umschlag wie im Preiskampf).
- Beispiel: 8 Wohnmodule mit je 70 Credits Verlust, 1 000 Credits Fixkosten, 11 Labormodule mit variablen Stückkosten von 680 Credits: $680+\frac{1\,000+560}{11}\approx 821{,}82$.
- **Entscheidung 2:** Station Aurora bietet Bauteile frei Werft an. Zu vergleichen sind die Kosten je Bauteil mit neuer Fracht und Fertigung, $\vec k_R\cdot RZ+\vec k_Z$. Es lohnen sich null bis drei Sorten, die Menge ist dann der ganze Bedarf aus $ZE\cdot\vec m$. Eingabe: drei Zahlen, 0 ist erlaubt.
- Beispiel: Kosten je Träger, Zelle, Paneel bisher 141, 75, 115 Credits, mit 7 Credits mehr Fracht je Tonne 197, 103, 171. Angebote 173, 113, 198: Nur Träger zukaufen. Mit der alten Fracht kaufte man nichts, ohne die Fertigungskosten (40 je Träger) auch nicht.
- Die höchste tragbare Frachtrate ist eine große Frage, keine Entscheidung: Als Entscheidung wäre sie der Eigenbau aus Velotec noch einmal.

### Strandgut

- **Entscheidung 1:** An der Station treibt ein Wrack mit zwei Modulsorten. Der Scanner zeigt nur die Rohstoffe je Modul ($RE$), gebaut wurde mit bekannten Bauteilen ($RZ$), also $ZE=RZ^{-1}\cdot RE$. Eine Reparatur braucht Träger, Zellen und Paneele. Der Rover erreicht nur eine Sorte, jedes geöffnete Modul kostet einen Außeneinsatz. Es zählt das größte der Verhältnisse Bedarf durch Inhalt, aufgerundet (Gegenstück zum Engpass in „Zwei Funksprüche“). Fälle: Sorte A, Sorte B, das Depot reicht (0).
- Beispiel: Bedarf 7, 27, 33. A enthält 1, 1, 3, B enthält 2, 2, 2 Bauteile. Nötig sind 27 Module von A oder 17 von B, obwohl A mit 51 t gegen 50 t mehr wiegt.
- **Entscheidung 2:** Andere Wrackmodule bestehen aus fremden Bauteilen, Kernen und Ringen. Nach dem Öffnen ist $ZE$ bekannt, $RE$ vom Scanner, also $RZ=RE\cdot ZE^{-1}$. Das Wasser im Eis der Bauteile wird gebraucht, möglichst wenige Teile sollen geopfert werden. Fälle: eine Sorte reicht, beide nötig, der Tank reicht (0 und 0).
- Beispiel (Zeilen Erz, Eis bzw. Kern, Ring): $ZE=\begin{pmatrix}2&2\\1&2\end{pmatrix}$, $RE=\begin{pmatrix}22&28\\19&22\end{pmatrix}$, also $RZ=\begin{pmatrix}8&6\\8&3\end{pmatrix}$. Vorrat 13 Kerne und 15 Ringe, gebraucht werden 134 t Eis: 13 Kerne (104 t) und 10 Ringe (30 t). $ZE^{-1}\cdot RE=\begin{pmatrix}3&6\\8&8\end{pmatrix}$ ist auch definiert, aber falsch.

### Alles muss raus

- **Lage:** Die Station wird abgebaut, die Tanks fliegen nur leer mit. Vier Modulsorten (Wohn-, Labor-, Solar-, Dockmodul) aus drei Rohstoffen. $RE\cdot\vec m=\vec r$ hat unendlich viele Lösungen, Parameter $t$ ist die Zahl der Dockmodule.
- **Entscheidung 1:** vier Stückzahlen, die alle Tanks leeren und den höchsten Deckungsbeitrag bringen. Fälle: Das Dockmodul lohnt sich, lohnt sich nicht (obwohl es je Stück am meisten bringt), ohne Dockmodul ist die Räumung unmöglich, weil eine Menge negativ wäre.
- Beispiel: $\vec m(t)=(31-t\mid 2+t\mid 43-2t\mid t)$, ganzzahlig $0\le t\le 21$. Deckungsbeiträge je Stück 55, 65, 65, 105 Credits. Jedes Dockmodul mehr ändert den Gesamtbetrag um $-15$: 4 630 Credits bei $t=0$, 4 315 bei $t=21$.
- **Entscheidung 2:** Die Kolonie verlangt ein Mengenverhältnis, eine Gesamtzahl oder einen Kostenbetrag. Fälle: erfüllbar, negative Menge nötig, keine ganzen Module. Eingabe: vier Zahlen oder „Absagen“ als eigener Knopf.
- Gebaut mit einem Probelauf nach Entscheidung 1: Gebaut wird erst nach der Antwort an die Kolonie, sonst wäre das Lager schon leer.
- Beispiel: „doppelt so viele Wohn- wie Labormodule“ führt auf $31-t=2(2+t)$, also $t=9$ und $(22\mid 11\mid 25\mid 9)$. „Doppelt so viele Dock- wie Wohnmodule“ führt auf $t=20\frac{2}{3}$: absagen.

## Gegenüber dem alten Spiel

| Altes Kapitel | Jetzt | Grund |
|---|---|---|
| Das Rezeptbuch | entfällt | Drei Fassungen zu vergleichen ist ein Quiz. Ablesen und Übertragen stecken in den ersten Fragen von „Zwei Funksprüche“. |
| Die Versorgungskapsel | in „Zwei Funksprüche“ | dieselbe Bestellung |
| Das beschädigte Logbuch | „Strandgut“, jetzt im Gürtel | Rekonstruieren war reine Rechnung, jetzt hängt eine Wahl daran. |
| Zwei Funksprüche | Fassung des Prototyps | trägt |
| Die Frachtrate | „Jede Tonne zählt“ | Der künstliche Gewinndeckel entfällt, das Limit wird eine Frage. |
| Die Ausbeute | entfällt | Eine von drei Möglichkeiten lässt sich raten. Die negative Menge kommt in „Alles muss raus“ vor. |
| Das Abflugfenster, Die Bestellung der Kolonie | in „Alles muss raus“ zusammengelegt | gleiches Lager, gleiches $\vec m(t)$ |
| Der letzte Flug | entfällt | Wiederholung; der Abschied ist jetzt der Rahmen von „Alles muss raus“. |

Bewusst in Kauf genommen: Das Rangkriterium wird nicht mehr eigens gespielt, die restlose Räumung mit eindeutiger Lösung ist höchstens eine Frage.

## Werkzeuge

Grundsatz: **Der Rechner wertet aus, der Ansatz liegt beim Schüler.** Ausgangspunkt ist der Matrizenrechner des Prototyps (anklicken statt tippen, letzte drei Ergebnisse als Knöpfe). Er wächst je Kapitel nur um das Nötige:

| Kapitel | Neu | Beim Schüler bleibt |
|---|---|---|
| Zwei Funksprüche | nichts | welche Matrix, welche Reihenfolge |
| Jede Tonne zählt | eigene Zeile eingeben, Plus und Minus | welche Kosten zu welcher Stufe gehören |
| Strandgut | Inverse, exakt mit Brüchen | welche Matrix, welche Seite |
| Alles muss raus | Gleichungssystem aus Matrix und Spalte lösen | Gleichungen ansetzen, Lösung deuten, zulässigen Bereich finden |

- Gemeldet werden nur unpassende Formate und fehlende Inverse. Ein definiertes, aber falsches Produkt wird ohne Warnung gerechnet.
- Der Löser schreibt neutral $x_1=31-x_4$, die letzte Unbekannte bleibt frei. Zu negativen oder gebrochenen Mengen sagt er nichts.
- Ein Ausfall des Rechners kommt nur bei Fragen vor, die sich mit Diagramm und Taschenrechner lösen lassen, also nicht bei der Inversen oder dem Gleichungssystem.
- Die Texteingabe des alten Rechenwerks entfällt.
- Wo die Erweiterungen ansetzen, steht in `planspiele/aussenposten-1/README.md` („Den Matrizenrechner erweitern“).

## Festlegungen

- **Ordner:** neues Spiel in `planspiele/aussenposten-1/` (`key` ebenso), Gemeinsames (Stationen, Asteroiden, Güter, Leute, Bilder, Matrizenrechner, Diagramm) in `planspiele/aussenposten-gemeinsam/`. Der alte Schlüssel `aussenposten` gehörte dem alten Spiel und wird nicht wieder vergeben, daran hängen gespeicherte Stände.
- **Einheiten:** Tonnen, Stück, Credits; keine ME.
- **Namen** (Autor, 2026-12-25): Das Spiel heißt „Außenposten“, das vierte Kapitel „Alles muss raus“. Es hieß zuerst „Das Abflugfenster“, daher sein Schlüssel `abflug`.
- **Aussehen:** Mondwerft wie im Prototyp in kühlem Blaugrau, Asteroidengürtel in dunklem Violett und Rost wie im alten Spiel. Ton nüchtern wie in einem Raumfahrtfilm.

## Reihenfolge

1. **Zwei Funksprüche** mit Spielrahmen (`plan.js`, Startseite, gemeinsamer Ordner). Logik und Oberfläche liegen weitgehend vor, und das Kapitel öffnet die Kette. Die übrigen drei stehen mit `folgt: true` auf der Startseite. Gebaut am 2026-12-25.
2. **Jede Tonne zählt.** Gebaut am 2026-12-25.
3. **Strandgut.** Gebaut am 2026-12-25.
4. **Alles muss raus.** Gebaut am 2026-12-25. Am selben Tag hat das neue Spiel das alte ersetzt.

## Offen

- **Strandgut** ist das größte Wagnis: zwei Inversen in einem Kapitel. Gebaut ist es wie geplant, mit Lernenden nicht erprobt. Wird es zu schwer, die zweite Hälfte vereinfachen.
- **Alles muss raus** ist ein Kapitel geblieben: acht Fragen und zwei Entscheidungen, weil Lager und $\vec m(t)$ in beiden Hälften dieselben sind. Zeigt sich mit Lernenden, dass es zu voll ist, wird die Bedingung der Kolonie ein fünftes Kapitel.
- Die Zahlen oben sind nachgerechnete Beispiele. Ziehung, Wertung und Ertrag von Ratestrategien werden je Kapitel beim Bauen festgelegt und geprüft.
