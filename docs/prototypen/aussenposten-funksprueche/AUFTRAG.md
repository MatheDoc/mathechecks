# Auftrag: „Zwei Funksprüche“ (Außenposten) nach dem Kapitelmuster

Vorbereitet am 2026-12-22, am selben Tag gebaut. Stand und Aufbau: `README.md`. Dieser Text bleibt als Begründung stehen. Mit dem Autor vereinbart: Auswahl ist die Station, Leck und neues Verhältnis wechseln, nur ein Auftrag statt drei Anfragen, kein Umschlag, Ereignis erst nach Frage 7.

## Ziel

Das Kapitel „Zwei Funksprüche“ der Stufe Mondwerft als eigenständigen Prototyp in diesem Ordner neu bauen, nach `docs/plattform/spiele-kapitelmuster.md`. `planspiele/aussenposten/` bleibt unverändert.

## Warum dieses Kapitel

Dritter Prototyp nach Preiskampf (Kostenfunktionen) und Abendshow (Binomialverteilung), diesmal lineare Algebra. Geprüft wird, was die ersten beiden nicht hatten:

- **Antworten sind auch Vektoren**, nicht nur einzelne Zahlen (Bestellliste mit drei Rohstoffen).
- **Kein Funktionsgraph:** rechts stehen Verflechtungsdiagramm, Matrizen und ein Rechner für Matrizen.

Danach wird der gemeinsame Baustein aus allen drei Prototypen herausgelöst, erst dann werden die vier Planspiele umgestellt (Reihenfolge in `spiele-kapitelmuster.md`, „Wie es weitergeht“).

## Zuerst lesen

1. `docs/plattform/spiele-kapitelmuster.md`, auch der Abschnitt „Erfahrungen aus den Prototypen“
2. `docs/prototypen/bude-abendshow/`: README, `logik.js`, `index.html`. Beste technische Vorlage: neuester Stand, dreispaltiger Bericht, feste Laufzeiten, Prüfskripte in JavaScript und Python
3. `docs/prototypen/velotec-preiskampf/README.md` zum Vergleich
4. `planspiele/aussenposten/index.html`: `welt`, `rundeNachbestellung`, `baueFunk`, `linie`, Rechenwerk (`rechenwerk`, exakte Brüche), `matHtml`, Kulisse der Mondwerft; `planspiele/aussenposten/README.md` als Landkarte
5. `lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/skript.md` (Schreibweisen), Checks 1 bis 3 in `_data/checks.json`

## Fachlicher Kern

Check 3 („benötigte Inputs und herstellbare Outputs berechnen und mit dem Lagerbestand abgleichen, auch bei vorgegebenem Mengenverhältnis“), dazu Fragen aus den Checks 1 und 2.

## Entwurf (Vorschlag, darf verworfen werden)

Dem Autor ist bisher nur eine grobe Skizze bekannt (Auswahl, Fragen der Crew, nachbestellen, Ereignis, höchste Zusage); er hat ihr zugestimmt. Alles Genauere hier ist offen.

**Auswahl:** etwa die Station, die den ersten Auftrag funkt (kleines Observatorium, Basis, große Siedlung). Sie bestimmt die Größenordnung. Im Gespräch war auch die Wahl des Moduls.

**Leute:** zum Beispiel Kommandantin, Lagerist, Technikerin, Funker, Frachtpilotin. Fragen aus einem Vorrat:

- klein: Wie viele Zellen stecken in einem Labormodul? Wie viel Eis steckt in einem Labormodul (über alle Bauteile)? Was wiegt oder kostet die Lieferung? Wie viele Träger braucht der Auftrag?
- groß: Wie viel Silikat braucht der ganze Auftrag? Wie oft lässt sich der Satz bauen, wenn nur das Eis zählt?

**Entscheidung 1, was wird nachbestellt?** Drei Zahlen (Erz, Eis, Silikat). Die Lage wechselt: (A) zwei Rohstoffe fehlen, (B) das Lager reicht, richtig ist 0, 0, 0, (C) nur einer fehlt. Falle: Die Summe im Lager genügt, trotzdem fehlt etwas.

**Ereignis:** Ein Tank wird beschädigt, oder die Gegenseite will ein anderes Mengenverhältnis.

**Entscheidung 2, wie viele Sätze sagst du höchstens zu?** Module im festen Verhältnis, begrenzt durch den Engpass. Der kleinste Bestand ist oft nicht der Engpass, darf es aber manchmal sein, sonst wird das Gegenteil zur Regel.

**Lauf:** Tanks leeren sich, Module zählen hoch; bei der zweiten Entscheidung sieht man, welcher Tank zuerst leer ist. **Bericht:** Tabelle Rohstoff für Rohstoff (Bedarf, Lager, bestellt bzw. „reicht für“), die eigene Entscheidung darin.

## Nachgerechnete Beispielpartie

$$RZ=\begin{pmatrix}2&1&0\\0&3&1\\1&0&4\end{pmatrix},\quad ZE=\begin{pmatrix}1&2\\2&1\\1&3\end{pmatrix},\quad RE=RZ\cdot ZE=\begin{pmatrix}4&5\\7&6\\5&14\end{pmatrix}$$

Zeilen: Erz, Eis, Silikat bzw. Träger, Zelle, Paneel. Spalten von $RE$: Wohnmodul, Labormodul.

| | Erz | Eis | Silikat | |
|---|---|---|---|---|
| Bedarf für 8 Wohn- und 14 Labormodule | 102 | 140 | 236 | zusammen 478 |
| Lager | 90 | 240 | 170 | zusammen 500, die Summe täuscht |
| nachbestellen | 12 | 0 | 66 | |

Zweiter Funkspruch, je Satz 1 Wohn- und 2 Labormodule:

| | Erz | Eis | Silikat | höchstens |
|---|---|---|---|---|
| Bedarf je Satz | 14 | 19 | 33 | |
| Tanks | 300 | 340 | 700 | |
| reicht für Sätze | 21,43 | 17,89 | 21,21 | 17 (Engpass Eis, kleinster Bestand Erz) |
| nach einem Leck: Silikat nur noch 560 | 21,43 | 17,89 | 16,97 | 16 (Engpass Silikat) |

Typischer Fehler: Summe der Tanks durch Summe des Bedarfs, im ersten Fall 1 340 : 66 ≈ 20,3.

## Darauf kommt es an

- **Eingabe von Vektoren:** drei beschriftete Felder, keine Matrixschreibweise. Zu klären ist, wie die Rückmeldung aussieht, wenn nur ein Teil stimmt, ohne die Lösung zu verraten.
- **Wertung der Bestellung:** Vorschlag: genau die Fehlmengen ist sehr gut, alles gedeckt mit etwas zu viel ist brauchbar, etwas fehlt ist daneben. Die Zusage: genau die größte Zahl ist sehr gut, knapp darunter brauchbar, darüber daneben.
- **Rechenwerk:** Das vorhandene nimmt Text entgegen (`RE*m - L`), was mühsam sein kann. Es soll rechnen, aber nicht entscheiden, welche Matrix und welche Reihenfolge richtig ist. Bedienung vorher überlegen (anklicken statt tippen?).
- **RE nicht vorgeben**, wenn nach Rohstoffen je Modul gefragt ist. Der Weg über die Bauteile ist der Kern.
- **Ausfall des Werkzeugs** wie in der Abendshow: einmal je Partie ohne Rechenwerk, nur mit dem Verflechtungsdiagramm (Wege addieren).
- **Stückzahlen sind ganz.** Bei Sätzen wird abgerundet; die Ziehung meidet Quotienten knapp an einer ganzen Zahl.
- **Raten messen:** nichts bestellen, den ganzen Bedarf bestellen, kleinster Bestand als Engpass, Summe durch Summe.
- **Umschlag:** Der Autor mag ihn (Grenze nennen, bevor das Angebot aufgedeckt wird). Nur verwenden, wenn er hier natürlich passt.
- **Optik** von der Mondwerft übernehmen, Aufteilung des Bildschirms wie in den beiden Prototypen.

## Offen für die Vorstellung im Chat

1. Station oder Modul als Auswahl?
2. Welches Ereignis, oder beide im Wechsel?
3. Eine von drei Anfragen auswählen, wie im heutigen Kapitel, oder nur ein Auftrag?

## Startnachricht für den neuen Chat

> Bau das Außenposten-Kapitel „Zwei Funksprüche“ als Prototyp nach unserem Kapitelmuster. Alles Nötige steht in `docs/prototypen/aussenposten-funksprueche/AUFTRAG.md`. Stell mir zuerst eine Partie vollständig ausformuliert im Chat vor, danach baust du.
