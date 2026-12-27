# Das Kleingedruckte (Die Bude, Stufe „Las Vegas“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/bude-kapitelplan.md`, gebaut am 2026-12-26, Sichtung offen. Letztes Kapitel des Spiels. Checks: HT 03 (Parameter aus einer Fehlerwahrscheinlichkeit), HT 02 (Regel herleiten). Läuft auf dem Baustein `../../kapitel-baustein/`, Räder, Rechner und Bilder kommen aus `../../bude-gemeinsam/`.

## Ablauf

1. Rad wählen: Silver Comet (ehrliche Trefferchance 1/20), Mustang (1/10), Cactus Queen (1/4).
2. **Der Vertrag:** Der Magnet ist gefunden, die gezinkte Trefferchance bekannt. Eine Versicherung zahlt, wenn der Probelauf beide Fehler begrenzt: Ein ehrliches Rad steht höchstens mit 1, 5 oder 10 % still (§1), ein gezinktes läuft höchstens mit 2, 5, 10 oder 20 % weiter (§2), gedreht wird in Zehnerserien (§3). Vier Fragen, dann **Entscheidung 1**: Wie viele Probedrehs je Rad reichen gerade?
3. **Schwächere Magnete:** Jeder neue Magnet ist anders stark, und die Zahl der Drehs ändert sich. Es gilt die richtige Lösung aus Entscheidung 1, unabhängig von der eigenen Wahl. Vier Fragen, dann **Entscheidung 2**: Ab (oder bis zu) welcher Trefferchance garantierst du, ein gezinktes Rad zu finden?
4. Bilanz.

Vier Fälle je Rad. Beim Neustart wird der letzte Fall nicht wiederholt.

| | Möglichkeiten |
|---|---|
| `seite` | Gezinkte Räder treffen zu `oft` (rechtsseitig) oder zu `selten` (linksseitig) |
| `drehs` | Der Probelauf für Entscheidung 2 ist `kurz` (weniger Drehs als vereinbart) oder `lang` (mehr) |

Dazu wechseln beide Vorgaben, und das Angebot der Versicherung ist mal zu knapp, mal großzügiger als nötig. Wie viele Räder im Saal gezinkt sind, erfährt niemand; diese Frage gehört Deadstock.

## Fragen

| Nr. | Wert | Inhalt |
|---|---|---|
| 0 | klein | Angebot der Versicherung: Kosten des Probelaufs, Treffer eines gezinkten Rads im Schnitt oder Unterschied zum ehrlichen |
| 1 | klein | sechs Prüffirmen antippen: Welche halten beide Paragrafen ein? Eine trifft eine Vorgabe genau, eine passt nur, wenn man beide vertauscht |
| 2 | groß | Grenze zum Angebot, die §1 gerade noch erlaubt (HT 02) |
| 3 | groß | Wie wahrscheinlich rutscht ein gezinktes Rad damit durch? (Fehler 2. Art) |
| 4 | klein | wie Frage 0, mit neuem Magneten oder neuer Zahl an Drehs, aber eine andere Art als dort |
| 5 | klein | Alte Grenze bei neuer Zahl an Drehs: Wie viele ehrliche stehen still, oder wie viele gezinkte rutschen durch? Es wird immer das gefragt, was dabei schlecht wird |
| 6 | klein | mehrere Räder: mindestens eines rutscht durch oder steht zu Unrecht still |
| 7 | groß | Protokoll mit Kaffeefleck: Trefferchance oder Zahl der Drehs aus einer Fehlerwahrscheinlichkeit bestimmen (HT 03) |

## Wertung

| | sehr gut | brauchbar | daneben |
|---|---|---|---|
| Entscheidung 1 | die kleinste Zahl in Zehnerschritten, mit der sich beide Vorgaben zugleich einhalten lassen | beide Vorgaben halten, bis zu 30 Drehs mehr | eine Vorgabe verletzt oder noch mehr Drehs |
| Entscheidung 2 | die schwächste Trefferchance in Zehntelprozent, für die die Zusage hält | die Zusage hält, ist aber etwas zu vorsichtig: bis zu einem Prozentpunkt, linksseitig bei Silver Comet und Mustang bis 0,3 | zu viel versprochen oder noch vorsichtiger |

- **Die Grenze springt:** Bei ehrlich 10 %, gezinkt 18 %, Niveau 5 % und höchstens 10 % übersehen reichen 160 Drehs, 170 nicht. Deshalb ist nach der *kleinsten* Zahl gefragt, und jede eingegebene Zahl wird selbst nachgerechnet. Eine größere, die die Vorgaben wieder verletzt, ist „daneben“; der Bericht erklärt den Sprung.
- Gewertet wird nie, wie ein Lauf ausgeht. Höchstens 750 Punkte, schlechtester Durchgang −550.

Raten und typische Fehler, Punkte im Mittel über alle Fälle (von 100):

- **Entscheidung 1:** Angebot lassen 4, Angebot plus 50 Drehs 22, Angebot verdoppelt 15, immer 100, 150 oder 200 Drehs höchstens 14, nur §1 beachtet 0, nur §2 beachtet 2, Grenze des Angebots nicht mitgezogen 4, falsche Seite 0, letzte verbotene Grenze genommen 2, dieselbe Vorgabe für beide Fehler 7, Vorgaben vertauscht 23, eine Serie zu wenig 0, eine Serie zu viel 42.
- **Entscheidung 2:** alten oder neuen Magneten eintragen 1, Grenze nicht mitgezogen 0, letzte verbotene Grenze genommen 0, Grenze geteilt durch Drehs 0, „findet“ und „übersieht“ vertauscht 0, dieselbe Vorgabe für beide Fehler 6, Vorgaben vertauscht 23, einen Schritt zu viel versprochen 0, einen Schritt zu vorsichtig 50, in die sichere Richtung auf ganze Prozent gerundet 46.
- **Vorgaben vertauscht** bringt nie die volle Punktzahl, solche Zahlensätze verwirft die Ziehung. Ganz ausschließen lässt sich „brauchbar“ nicht: Beide Fehler gehen fast gleich in die nötige Zahl der Drehs ein.
- **Näherung:** Der Lernbereich lehrt Probieren mit dem Rechner, damit ist die volle Punktzahl immer erreichbar. Mit der Normalverteilung kommt man auf 27 und 14; deshalb sagt der Versicherer vor Entscheidung 1, dass eine Näherung nicht genügt.

## Zahlen

- Gesucht sind 60 bis 400 Drehs, das Angebot liegt mindestens 30 daneben. Mit so vielen Drehs wie gesucht plus zehn reicht es bei Silver Comet und Mustang in etwa jeder vierten Partie wieder nicht, bei Cactus Queen nie.
- Rund um Lösung und Angebot liegt keine Wahrscheinlichkeit so knapp an der Vorgabe, dass die vier Nachkommastellen des Rechners in die Irre führen.
- Im Protokoll ist die Wahrscheinlichkeit auf zwei Nachkommastellen in Prozent angegeben. Im Raster (ganze Prozent, linksseitig bei Silver Comet und Mustang Zehntel; Drehs in Einerschritten) passt genau ein Wert.
- Kein Wert aus der Liste typischer Fehler wird als richtige Antwort angenommen; solche Zahlensätze verwirft die Ziehung.

## Besonderheiten

- **Die Grenze sucht der Schüler selbst**, gefragt ist bei Entscheidung 1 aber nur die Zahl der Drehs. Der Versicherer sagt vorher, dass zu jeder Zahl die beste erlaubte Grenze gehört.
- **Zehntelprozent bei Entscheidung 2** (Festlegung beim Bauen): In ganzen Prozent traf bei Cactus Queen ein Vertauschen der Vorgaben meist genau die Lösung, und links von 5 % gab es kaum verschiedene Antworten.
- **Das Diagramm folgt dem Binomial-Rechner:** Es zeigt die Verteilungen für die dort eingetragene Zahl an Drehs, nach dem Ereignis auch für die eingetragene Trefferchance. So sieht man die Histogramme auseinanderrücken. Wahrscheinlichkeiten zeigt es nicht; eine Grenze steht erst im Bild, wenn sie bekannt ist, unter dem Zeiger lässt sie sich probeweise verschieben.
- Bis zur Lösung der ersten Frage jedes Teils steht rechts das Rad, sonst ließe sich der Durchschnitt an der höchsten Säule ablesen.
- **Läufe:** Jeder Dreh jedes Rads wird einzeln ausgelost. „Die Abnahme“ prüft 30 ehrliche und 30 gezinkte Räder mit der eigenen Zahl an Drehs. „Der Härtetest“ prüft 30 Räder mit genau der zugesagten Trefferchance und daneben je 40 Räder in bis zu acht Magnetstärken; am Ende kommt die berechnete Kurve dazu.
- **Beträge** stehen als „Dollar“ im Text, nicht als Zeichen: Zwischen zwei `$` setzt MathJax Formeln.

## Dateien und Prüfen

- `logik.js`: Zahlenziehung, Fragen, Wertung, Berichte, ohne Oberfläche. `index.html`: Lage, Läufe, Entscheidungen.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 1 200 Partien und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig mit ganzen Zahlen und Brüchen nach, beide Entscheidungen durch Durchprobieren, dazu die Gleichungen und Wahrscheinlichkeiten in den Rechenwegen und Berichten.
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/bude-1/kleingedruckt`.

Einzelne Stelle: `?seed=7&wahl=queen&seite=oft&drehs=kurz&fast&gelesen#schritt=5`. Schritt 0 bis 12: 4 ist Entscheidung 1, 5 die Abnahme, 6 das Ereignis, 10 Entscheidung 2, 11 der Härtetest, 12 die Bilanz.
