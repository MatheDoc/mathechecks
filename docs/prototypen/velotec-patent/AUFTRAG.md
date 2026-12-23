# Auftrag: „Das Patent“ (Velotec) nach dem Kapitelmuster

Vorbereitet am 2026-12-23. Der Autor möchte, dass direkt gebaut wird: keine Partie vorab im Chat, keine Freigabe abwarten. Das Kapitel und seine zwei Entscheidungen stammen aus dem besprochenen Plan (`docs/plattform/velotec-kapitelplan.md`). Fragen, Modelle, Zahlenbereiche und Schwellen unten sind ein Vorschlag, den der Autor noch nicht gesehen hat; Besseres ist erlaubt, Abweichungen in der Übergabe nennen.

> Nach der ersten Sichtung (2026-12-23) geändert: andere Modelle und Zahlenbereiche, leichte erste Frage, Rechner mit Zwischenergebnissen. Es gilt die `README.md`.

## Ziel

Eigenständiger Prototyp in diesem Ordner auf dem gemeinsamen Baustein, spielbar per Doppelklick. `planspiele/velotec/` bleibt unverändert.

## Zuerst lesen

1. `docs/plattform/spiele-kapitelmuster.md` (Regeln, Erfahrungen)
2. `docs/prototypen/kapitel-baustein/README.md` (Technik, Angaben, Prüfen)
3. `docs/prototypen/velotec-preiskampf/`: `logik.js`, `index.html`, `pruefe_logik.js`. Beste Vorlage: gleiche Kostenfunktion, Gleichungslöser, Diagramm mit Ablesen, Anhänger, Kulisse

## Fachlicher Kern

OF 05 (Gewinnsituationen im Angebotsmonopol, Auswirkungen von Veränderungen), OF 04 (Kennzahlen berechnen), OF 01 (Preis-Absatz-Funktion aufstellen).

$K(x)=ax^3-bx^2+cx+d$ (ertragsgesetzlich, $b^2<3ac$), $p(x)=n-mx$, $x$ in Stück, Beträge in €. Gebaut wird genau, was sich zum gesetzten Preis verkauft.

**Aussage des Kapitels:** Steigt die Miete, bleibt der beste Preis. Wird das Material teurer, steigt er, aber um weniger als die Hälfte der Erhöhung. Verschiebt sich die Nachfrage, ändert er sich um mehr als die Hälfte der Verschiebung, aber nicht um die ganze. (Gilt, wenn die beste Menge hinter der Wendestelle von $K$ liegt; die Ziehung sichert das.)

## Ablauf

**Auswahl:** drei patentierte Neuheiten, Namen männlich wie im Preiskampf.

| Modell | was | Größenordnung (beste Stückzahl, Preis) |
|---|---|---|
| Falter | faltbarer Einkaufsanhänger | 400 bis 1 300 Stück, 150 bis 350 € |
| Pendler | faltbarer Lastenanhänger | 200 bis 650 Stück, 300 bis 700 € |
| Siebenschläfer | Schlafanhänger fürs Rad | 75 bis 230 Stück, 1 000 bis 2 300 € |

**Fälle:** `ereignis` (miete, material, nachfrage) × `richtung` (rauf, runter), 6 je Modell. Anlässe: Vermieterin; Stahlhändler oder neuer Lieferant; Testsieg oder billiges Nachahmerprodukt.

| Nr. | Wert | Frage (Inhalt, Wortlaut im Szenario ausformulieren) |
|---|---|---|
| 1 | klein | Marktforschung: höchster Preis, zu dem noch jemand kauft, und eine zweite Beobachtung. Um wie viel muss der Preis sinken, damit einer mehr gekauft wird? Danach steht $p(x)$ in den Unterlagen. |
| 2 | klein, Vorrat | Absatz bei einem Preis; Preis für eine Stückzahl; Einnahmen bei einer Stückzahl |
| 3 | klein, Vorrat | Gesamtkosten; Kosten je Stück; Ergebnis, jeweils bei einer Stückzahl |
| 4 | groß | Hausbank: Wie viele müssen wir mindestens verkaufen, um etwas zu verdienen? (Gewinnschwelle) |
| 5 | groß | Vertriebsleiterin: Bei welchem Preis nehmen wir am meisten ein? (Erlösmaximum, zugleich der Köder für Entscheidung 1) |
| | **Entscheidung 1** | Welchen Preis setzt du? Ziel: möglichst viel Gewinn im Quartal. |
| | *Ereignis* | eigener Bildschirm mit „Verstanden“, danach links mit „vorher …“ |
| 6 | klein | Genau eine Zahl in $K(x)$ oder $p(x)$ ändert sich. Wie lautet sie jetzt? |
| 7 | klein, Vorrat | Bleiben wir beim besten Preis von vorher: Was bleibt jetzt unterm Strich? Oder: Wie viele verkaufen wir dann, was kosten sie? |
| 8 | groß, Vorrat | Ab bzw. bis zu welcher Stückzahl machen wir jetzt Gewinn? Bei der Miete verschiebt sich die Schwelle, der beste Preis nicht. |
| | **Entscheidung 2** | Welcher Preis gilt ab jetzt? Die Vertriebsleiterin rät vorher zur Falle (siehe unten). |

- **Die gewinnmaximale Menge nicht als Frage stellen.** Sonst bliebe für die Entscheidung nur Einsetzen (mit dem Autor besprochen: Der Preis ist der Zielpunkt, auf dem Weg dahin gibt es etwas zu tun).
- **Eingetragene Stückzahl statt Preis** ist der typische Fehler: im Bericht erkennen und benennen, nicht vorher warnen.
- **Rat vor Entscheidung 2:** Miete auf den Preis umlegen, Materialänderung voll weitergeben, bei veränderter Nachfrage den Preis lassen. Mal ist der Rat nah dran, nie richtig; er darf nicht zur Regel „Gegenteil tun“ werden, die Größe der Änderung muss gerechnet werden.

## Wertung

| | sehr gut | brauchbar |
|---|---|---|
| Entscheidung 1 | höchstens 1 % neben dem besten Preis | mindestens 90 % des größten Gewinns |
| Entscheidung 2, Material oder Nachfrage | höchstens 1 % neben dem neuen besten Preis | mindestens die Hälfte des Vorteils gegenüber dem alten Preis |
| Entscheidung 2, Miete | höchstens 1 % neben dem alten besten Preis | höchstens 2,5 % daneben |

Entscheidung 2 bewertet den Preis selbst, nicht die Änderung gegenüber dem eigenen Preis aus Entscheidung 1. Den besten Preis von dort nennt der Bericht.

## Zahlen: vorab geprobt

Der Gewinn ist um das Maximum flach. Im alten Spiel brachte der Preis mit dem höchsten Erlös noch 95 % des größten Gewinns. Deshalb muss die Ziehung Bedingungen erzwingen. `ziehung_probe.py` (Python, je Modell ein Aufruf) zeigt, dass es geht: im Schnitt 1 bis 52 Versuche je Partie.

- einfache Koeffizienten ($b$ höchstens zwei Nachkommastellen), beste Stückzahl nicht durch 10, bester Preis nicht durch 5 teilbar
- beste Stückzahl mindestens 15 % hinter der Wendestelle von $K$
- Preis mit dem höchsten Erlös bringt höchstens 90 % des größten Gewinns
- Material, Nachfrage: bester Preis ändert sich um mindestens 4 %, Anpassen bringt mindestens 3 % mehr Gewinn, der Rat liegt mindestens 3 % daneben
- Miete: je Stück umgelegt mindestens 4 % des Preises
- vorher und nachher genau eine Gewinnschwelle und eine Gewinngrenze

Ergebnis der Probe (60 Partien je Fall): „Preis mit dem höchsten Erlös“ 0 Punkte, „Stückkosten plus 20 %“ im Mittel 0 bis 27, Rat befolgen 0. „Preis lassen“ ist bei Miete richtig (100), sonst 0. Preisänderung je € Änderung in einer weiteren Stichprobe: Material 0,13 bis 0,48, Nachfrage 0,50 bis 0,90. Die Probe ist keine Spiellogik; die Prüfung am fertigen Kapitel ersetzt sie nicht.

## Nachgerechnetes Beispiel (Pendler, Material +150 €)

$K(x)=0{,}0005x^3-0{,}3x^2+200x+30\,000$, $p(x)=790-0{,}5x$

| | Preis | Stück | Ergebnis |
|---|---|---|---|
| höchster Erlös (312 050 €) | 395 € | 790 | 64 760,50 € (42 %) |
| **bester Preis** (genau 536,08 €) | 536 € | 508 | 152 558,94 € |

Bei 300 Stück: Preis 640 €, Einnahmen 192 000 €, Kosten 76 500 €, je Stück 255 €, Ergebnis 115 500 €. Gewinnschwelle 51,88, also 52 Stück; Gewinngrenze 872,97.

Nach der Erhöhung ist die Zahl vor $x$ 350, die Gewinnschwelle 70,87, also 71 Stück.

| | Preis | Stück | Ergebnis |
|---|---|---|---|
| Preis lassen | 536 € | 508 | 76 358,94 € |
| **bester Preis** (genau 577,78 €) | 578 € | 424 | 82 492,29 € |
| 150 € voll weitergeben | 686 € | 208 | 48 367,74 € |

Dieselben Zahlen mit 10 000 € mehr Miete: bester Preis weiter 536 €, Ergebnis 142 558,94 €, Gewinnschwelle 69,73. Mit 100 € höherer Zahlungsbereitschaft ($n=890$): bester Preis 611 € bei 558 Stück, 205 876,64 €; wer bei 536 € bleibt, verkauft 708 Stück und erreicht 180 819,74 €.

## Oberfläche

- **Links:** Lage, Unterlagen ($K(x)$, ab Frage 1 auch $p(x)$), Notizblock. **Rechts:** Diagramm mit Kosten und, sobald Frage 1 gelöst ist, Einnahmen; Rechner und Gleichungslöser wie im Preiskampf. Kurven erst nach Frage 6 auf den neuen Stand setzen (im Preiskampf `neuBekannt`). Den Verlauf des Gewinns nicht zeichnen, er verriete die Lösung.
- **Lauf** (6 Sekunden): Kundschaft läuft am Preisschild vorbei; wer mehr zu zahlen bereit ist, kauft, die anderen gehen weiter. Im bekannten Diagramm wandert die verkaufte Stückzahl mit. Zähler: verkauft, Ergebnis.
- **Bericht:** Tabelle mit Preis, Stück, Einnahmen, Kosten, Ergebnis. Nach Entscheidung 1: dein Preis, bester Preis, höchster Erlös. Nach Entscheidung 2: dein Preis, bester Preis, alter Preis, Rat. Rechenweg bis zum Preis: $G'(x)=0$, dann $p(x)$.
- **Aussehen:** Stufe „Betrieb“, Blaupause und technische Zeichnung aus der Stufe Patentinhaberin des alten Spiels (`KULISSEN` in `planspiele/velotec/index.html`), damit sie sich vom Preiskampf unterscheidet.
- Werden Kostenfunktion, Gleichungslöser oder Diagramm fast unverändert gebraucht: gemeinsam nutzen statt kopieren (etwa eine Datei für die Velotec-Kapitel). Der Preiskampf muss danach dieselben Partien liefern und seine Prüfungen bestehen.

## Prüfen

- `pruefe_logik.js` nach Vorlage des Preiskampfs (Deno unter `~/.deno/bin/deno`): alle 18 Fälle, beste Entscheidungen gegen Durchprobieren aller ganzen Preise, die Ziehungsbedingungen, Punkte der Ratestrategien oben
- Sollwerte in Python gegenrechnen
- aus `docs/prototypen/`: `python kapitel-baustein/pruefe_bild.py velotec-patent`, dazu von jedem Bildschirmtyp eine Aufnahme ansehen (1366 × 768 ohne Scrollen)
- unabhängige Prüfungen gleichzeitig laufen lassen

## Fertig, wenn

das Kapitel per Doppelklick durchspielbar ist, alle Prüfungen ohne Fehler sind, eine `README.md` in diesem Ordner das Kapitel beschreibt, `ziehung_probe.py` durch die echte Prüfung ersetzt und gelöscht ist und die Tabelle der Vorlagen in `kapitel-baustein/README.md` sowie der Stand in `velotec-kapitelplan.md` nachgezogen sind.

## Nicht Teil des Auftrags

Andere Kapitel, Anbindung an `kasse.js`, neue Avatare.

## Startnachricht für den neuen Chat

> Bau das Velotec-Kapitel „Das Patent“ als Prototyp nach unserem Kapitelmuster. Alles Nötige steht in `docs/prototypen/velotec-patent/AUFTRAG.md`. Leg direkt los, ohne Vorstellung im Chat. Offene Einzelheiten entscheidest du selbst und nennst sie mir am Ende.
