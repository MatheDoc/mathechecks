# Spiele

## Dokumentstatus

Konzept und Ideensammlung, Stand 2026-12-18, aus einem ersten Gespräch. Gebaut sind zwei Prototypen ohne Anbindung an die Plattform: das Planspiel „Die Bude“ (`docs/prototypen/bude/index.html`) und der Arcade-MVP „Lauf mit Spuren“ (`docs/prototypen/lauf/index.html`). Was unter **Grundsätze** steht, hat der Autor so festgelegt; alles unter **Ideen** und **Offene Fragen** ist Vorschlag.

- Lernformate, Player, Meine Checks: `lernformate.md`.
- Kurzfragen-Pool (gemeinsam mit Karteikarten und Wo stehe ich?): `lernformate.md`, Abschnitt „Karteikarten“.

## Ziel

Spiele auf dem Niveau der Sekundarstufe II, die es auf klassischen Lernplattformen so nicht gibt. Sie sind ein möglicher eigener Bereich von MatheChecks neben Bibliothek und Lernformaten und können selbst Lernformate sein (Stoffauswahl als Eingabe).

## Grundsätze

- **Mathematik ist der Spielzug**, nicht eine Quizfrage mit Belohnung dahinter. Wer rechnet, muss spürbar besser abschneiden als wer probiert.
- **Jedes Spiel ist allein spielbar.** Mehrspieler-Varianten sind nachrangig; wo ein Duell zum Spiel gehört, zuerst gegen einen Computergegner.
- **Progression:** Man soll merken, dass man weiterkommt (Beispiel des Autors: mit der Bude vom Schulfest aufs Oktoberfest bis nach Las Vegas). Vorschlag: Der Aufstieg hängt an gemeisterter Mathematik, nicht an Spielzeit, und jede Stufe bringt neue Mathematik mit.
- **Gestaltung:** Spiele dürfen und sollen spektakulärer aussehen als die Lernbereiche; das Graustufen-Design gilt dort, nicht hier. Ton für 16- bis 19-Jährige: nicht kindisch.
- **Animationen tragen möglichst Didaktisches:** viele Spiele an der Bude zeigen das Gesetz der großen Zahlen (Kasse nähert sich der Erwartungsgeraden); ein Zeitraffer über zehn Jahre zeigt exponentielles Wachstum.
- **Anschluss an die Hauptinhalte:** Läuft etwas schlecht, führt die Auswertung zum passenden Modul eines Checks (z. B. Trainingsaufgabe). Noch nicht im Detail geplant.
- **Zeitdruck nur beim Erkennen.** Wo gerechnet wird, läuft das Spiel rundenbasiert; Tempo belohnt sonst Raten.
- **Breite vor Feinschliff:** zunächst mehrere MVPs für verschiedene Lernbereiche und Spielarten, statt einen Prototyp auszuschärfen.
- Keine Nachbauten konkreter bestehender Spiele; Genres und Mechaniken sind frei.

## Zwei Familien

| | Planspiele | Arcade und Quiz |
|---|---|---|
| Prinzip | Entscheidungen in einem Szenario, die man ausrechnen kann | Kurzfragen in einer Spielhülle |
| Inhalt | fest an einen Lernbereich gebunden | jede Stoffauswahl (Liste von `check_id`s) |
| Aufwand | hoch je Spiel (Modell, Balancing) | einmal je Hülle, danach für alle Checks |
| Voraussetzung | keine | Kurzfragen-Pool |
| Bildschirm | breit (Laptop, Tablet quer) | je nach Hülle, auch Handy |

## Prototyp: Die Bude

Planspiel zu Zufallsgrößen und Binomialverteilung. Eine Datei, per Doppelklick lauffähig (MathJax vom CDN), nichts wird gespeichert.

- **Spielzug:** Glücksrad mit 12 gleich großen Feldern entwerfen (Einsatz $e$, bis zu drei Preisstufen mit Anzahl und Auszahlung, Schritte 0,50 €). $X = e - A$ ist der Gewinn der Bude je Spiel.
- **Besuchergruppen mit offenen Regeln:** Familien spielen, wenn mindestens die Hälfte der Felder mindestens den Einsatz auszahlt; Rechner ab einer Auszahlungsquote $E(A)/e$ von 75 %; Zocker ab einem Hauptgewinn vom 8-Fachen des Einsatzes. Von einer Gruppe spielt der Anteil $1 - e/3$, $1 - e/5$ bzw. $1 - e/6$.
- **Kalkulation:** Vor dem Öffnen $E(X)$ und freiwillig $\sigma(X)$ eintragen, ein Versuch, auf Cent. Richtig: je 10 € Prämie und die Prognose (Erwartung, Band $\mu \pm 2\sigma$) im Kassenverlauf. Das Spiel zeigt vorher keine Kennzahl an.
- **Risiko:** Lässt sich eine Auszahlung nicht aus der Kasse zahlen, schließt die Bude für den Tag (Startkasse 30 €).
- **Abrechnung:** Rechnung als Formel, erwarteter und tatsächlicher Tagesgewinn, bestes Angebot des Tages (per Durchprobieren berechnet).
- **Budenwoche (allein oder als Team an einem Rechner), 4 Tage:** Kindertag; Auflage (Quote mindestens 60 %, sonst 40 € Strafe); Abendshow (60 Spiele, $p = 1/6$, kleinste Bestellmenge Plüschbären mit mindestens 95 % Sicherheit, eingebauter Binomial-Rechner); Finale gegen eine Konkurrenzbude (das bessere Angebot bekommt 70 % einer Gruppe).
- **Budenduell (zu zweit, 3 Tage):** verdeckter Entwurf nacheinander, dann beide Buden am selben Besucherstrom.
- **Prüfen:** Die Spiellogik steht ohne DOM am Anfang des Skripts. Sprungmarken `#design`, `#sim`, `#report`, `#show`, `#showreport`, `#duel`, `#final`; `?fast` beschleunigt die Simulation.
- **Balancing (nachgerechnet):** Simulation trifft die Erwartungswerte; ein Angebot, das allen gefallen will, macht Verlust; ein Rad mit 24 € Hauptgewinn geht bei 30 € Kasse in etwa jedem vierten Lauf pleite.

Offen an der Bude: Das voreingestellte Rad gefällt keiner Gruppe (trockener Einstieg); das beste Angebot ist oft „eine Gruppe genau an der Schwelle bedienen“; von Hand durchgespielt und mit Lernenden erprobt ist noch nichts. Vorerst nicht weiter ausschärfen.

## Prototyp: Lauf mit Spuren

Erster Arcade-MVP auf den Testfragen, allein spielbar, hier mit der Binomialverteilung (9 Checks, 90 Fragen). Per Doppelklick lauffähig (MathJax vom CDN); im Browser gespeichert werden nur die beste Strecke und wie oft eine Frage schon gestellt wurde.

- **Ablauf:** Sprint (Funken einsammeln, Sperren ausweichen, reines Reagieren), dann bremst der Lauf zur Frage in Zeitlupe. Vier Tore in vier Spuren sind die Antworten; Spur wählen, durchstarten. Ein Sektor sind vier Fragen eines Checks, die Sektoren folgen der Stoffauswahl und beginnen danach mit höherem Tempo von vorn.
- **Kosten:** Ein Treffer bringt Schwung (×1,0 bis ×4,0; er vervielfacht Strecke und Tempo). Während der Frage hält der Schwung eine Lesezeit lang (6 s plus Textlänge), danach klingt er langsam ab; erzwungen wird keine Antwort. Eine Niete kostet den ganzen Schwung und einen von drei Energiepunkten (fünf Treffer in Folge geben einen zurück). Ohne Energie endet der Lauf.
- **Rückmeldung bei einer Niete:** richtige Antwort und der zum gewählten Distraktor hinterlegte Fehler (`fehler` der Testfrage); das Spiel wartet.
- **Die Idee dahinter, „Dem Zufall davon“:** 60 Schatten laufen mit und raten jede Frage ($p = 0{,}25$). Wer weniger Treffer hat als du, fällt auf der Strecke zurück. Am Horizont steht der Rateberg, die Verteilung $B(n;\,0{,}25)$ nach $n$ Fragen, mit den 60 Schatten als Punkten in ihren Balken und einem Lichtstrahl bei deiner Trefferzahl. Die Platzierung ist damit eine anschauliche Fassung von $P(X \geq k)$.
- **Auswertung:** Galtonbrett, dessen Stufen die Fragen des Laufs sind (Treffer rechts, Niete links): 2 000 ratende Schatten gegen den eigenen Pfad, darunter Häufigkeiten und Bernoulli-Formel im Vergleich, dazu $\mu$, $\sigma$ und $P(X \geq k)$ der Ratenden. Ein Satz erklärt, warum die Schatten binomialverteilt sind, man selbst aber nicht (Check 1). Darunter Treffer je Check und ein Link ins Training des schwächsten Checks.
- **Daten:** `build_fragen.py` erzeugt `fragen.js` aus `test/` und `_data/checks.json`; mit anderem Gebiet und Lernbereich als Argument läuft dieselbe Hülle für jeden Lernbereich.
- **Prüfen:** Logik ohne DOM am Anfang des Skripts; Sprungmarke `#finale` (oder `#finale=36`) zeigt die Auswertung mit ausgewürfeltem Lauf.
- **Aufbau:** `docs/prototypen/lauf/README.md` (Dateien, Phasen des Spiels, Stellschrauben, Speicher, bekannte Lücken); wer am Prototyp arbeitet, liest sie zuerst und pflegt sie mit.

Offen am Lauf: mit Lernenden nicht erprobt; Balancing (Lesezeit, Abklingen, Sprinttempo) nur grob gesetzt; lange Antworten sind am Handy eng; der Sprint trägt selbst keine Mathematik; der Link führt bisher nur auf die Trainingsseite des Lernbereichs, nicht zum Check.

## Ideen

### Planspiele

- **Velotec führen** (ökonomische Funktionen, lernbereichsübergreifend): über mehrere Quartale Preis (Cournot-Punkt), Menge (Gewinnmaximum, Betriebsoptimum), Kredit (Tilgungsplan), Rohstoffe (Verflechtungsmatrix), Lieferung annehmen oder reklamieren (Hypothesentest).
- **Zeitraffer** (Finanzmathematik): Entscheidungen zu Sparplan, Kredit, Sondertilgung, dann laufen die Jahre sichtbar durch.
- **Marktplatz live** (Marktgleichgewicht): Die Klasse spielt Anbieter und Nachfrager am eigenen Gerät, an der Tafel entsteht das Gleichgewicht. Mehrspieler, daher später.
- **Kurvenflug** (Funktionen, Differentialrechnung): Parameter einer Funktion so einstellen, dass ihr Graph durch Tore führt; schwere Level sind Steckbriefaufgaben.

### Arcade und Quiz (über den Kurzfragen-Pool)

- **Lauf mit Spuren:** Endlos-Lauf, die Spuren sind die Antworten. Für die Frage bremst das Spiel ab; eine falsche Antwort kostet mehr als eine langsame.
- **Die Leiter:** Quiz mit steigendem Einsatz und Sicherheitsstufen; Joker sind die Werkzeuge der Plattform (Tipp, Beispiel, Rechner). Kommt ohne Zeitdruck aus, Kandidat für den ersten Arcade-MVP.
- **Sicher oder nicht?:** Vor der Antwort Punkte auf die eigene Sicherheit setzen; belohnt ehrliche Selbsteinschätzung.
- **Rotstift:** Lösungsschritt erscheint, „stimmt“ oder „Fehler“ wischen. Material: Fehlerlösungen der Arbeitsblätter. Das Format fürs Handy.
- **Aufgabe des Tages:** eine Aufgabe täglich, für alle dieselbe, Ergebnis teilbar.
- **Klassenquiz an der Tafel:** Stoffauswahl als Link, alle antworten am Handy. Mehrspieler, daher später.

### Folgen des Kurzfragen-Pools für Arcade-Spiele

- Testfragen sind auf 10 bis 20 Sekunden ausgelegt: Ein Spiel kann nicht im Sekundentakt fragen. Das Tempo liegt zwischen den Fragen.
- Zehn Fragen je Check: Nach einigen Runden sind die Antworten bekannt. Für Begriffe und Notation ist das erwünschter Abruf, für kleine Rechnungen Auswendiglernen. Gesehene Fragen werden seltener gezogen; Rechenfragen bekommen Varianten mit anderen Zahlen direkt in den Testdateien (`test/README.md`, Abschnitt „Varianten“, erprobt an Binomialverteilung 07). Nach grober Auszählung sind rund 240 der 1 360 Testfragen reine Rechenfragen (Stochastik 36 %, Lineare Algebra 18 %, Analysis 12 %, Finanzmathematik 2 %); 61 der 136 Checks haben keine.

## Nächste Schritte

1. Testfragen auf Eigenständigkeit durchsehen und nachbessern (Grundlage des Pools, `lernformate.md`).
2. Erster Arcade-MVP auf den Testfragen: „Lauf mit Spuren“ ist als Prototyp gebaut; als zweite Hülle bietet sich Die Leiter an (ohne Zeitdruck).
3. Weitere Planspiel-MVPs für andere Lernbereiche (Vorschlag: Zeitraffer, dann Velotec).
4. Bude mit Lernenden erproben; danach über Ausbau (Optik, Progression, Anschluss an Checks) entscheiden.

## Offene Fragen

1. Wo die Spiele in der Oberfläche liegen (eigener Bereich, Spalte der Übersicht, Start aus Meine Checks) und ob sie in Quoten, XP oder Gutschriften zählen.
2. Wie ein Spiel an Checks gebunden wird (Planspiel: feste Liste von Checks; Arcade: Stoffauswahl) und wie der Anschluss in die Module aussieht.
3. Gemeinsame Gestaltung des Spielbereichs (eigene Optik, gemeinsame Bausteine für Auswertung und Progression).
4. Speicherung von Spielständen und Progression (ohne Konto im Browser, mit Konto dauerhaft; vgl. Format-Ereignisse in `lernformate.md`).
