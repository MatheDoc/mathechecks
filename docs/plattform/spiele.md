# Spiele

## Dokumentstatus

Konzept und Ideensammlung, Stand 2026-12-20. Gebaut sind fünf Prototypen: die Planspiele „Die Bude“ (`planspiele/bude/index.html`) und „Velotec führen“ (`planspiele/velotec/index.html`), seit 2026-12-20 über die Seite Planspiele (`planspiele/`, im Drei-Punkte-Menü) erreichbar, sonst ohne Anbindung an die Plattform, und die Arcade-MVPs „Spurt“, „Revier“ und „Rotstift“, die seit 2026-12-20 über die Spielhalle (`spielhalle/`, im Drei-Punkte-Menü) erreichbar sind, sonst aber ebenfalls ohne Anbindung (kein Login, kein Fortschritt). Was unter **Grundsätze** steht, hat der Autor so festgelegt; alles unter **Ideen** und **Offene Fragen** ist Vorschlag.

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
- **Ohne Taschenrechner spielbar**, Arcade wie Planspiel. Wo gerechnet werden muss, bringt das Spiel das Werkzeug mit (Binomial-Rechner der Bude, Controlling-Rechner bei Velotec). Das Werkzeug rechnet, es entscheidet nicht: Was man einsetzt und welche Gleichung man aufstellt, bleibt Sache des Spielers. Idee des Autors für alle Planspiele: Die Nutzung des Werkzeugs kostet Spielgeld. Vorschlag zur Abgrenzung: Kosten soll nur, womit man sich ohne Rechnen herantasten kann (Velotec: Funktionswerte), nicht der Weg, der eigenes Aufstellen verlangt (Gleichungslöser), und nicht, wo Durchgehen mehrerer Werte der richtige Weg ist (Binomial-Rechner der Bude bei der kleinsten Bestellmenge).
- **Einfache Koeffizienten, krumme Lösungen.** Funktionen sollen sich im Kopf ableiten lassen; optimale Mengen und Preise dürfen krumm sein und sollen es eher, weil man runde Werte rät.
- **Unterstützung bei der Entscheidung.** Ein Planspiel darf sich nicht wie eine Trainingsaufgabe mit Kontext anfühlen: Wer entscheidet, sieht schon vorher etwas (Diagramm, Werkzeug) und nicht erst im Ergebnis. Die Hilfe darf aber kein Herantasten ohne Rechnen erlauben: keine Anzeige, die der Eingabe folgt und zeigt, wie gut sie ist.
- **Zeitdruck nur beim Erkennen.** Wo gerechnet wird, läuft das Spiel rundenbasiert; Tempo belohnt sonst Raten.
- **Breite vor Feinschliff:** zunächst mehrere MVPs für verschiedene Lernbereiche und Spielarten, statt einen Prototyp auszuschärfen.
- Keine Nachbauten konkreter bestehender Spiele; Genres und Mechaniken sind frei.

## Zwei Familien

| | Planspiele | Arcade und Quiz |
|---|---|---|
| Prinzip | Entscheidungen in einem Szenario, die man ausrechnen kann | Kurzfragen in einer Spielhülle |
| Inhalt | feste Kapitel, jedes mit seinen Checks (siehe „Zuschnitt der Planspiele“) | jede Stoffauswahl (Liste von `check_id`s) |
| Aufwand | hoch je Spiel (Modell, Balancing) | einmal je Hülle, danach für alle Checks |
| Voraussetzung | keine | Kurzfragen-Pool |
| Bildschirm | breit (Laptop, Tablet quer) | je nach Hülle, auch Handy |

## Zuschnitt der Planspiele (Vorschlag)

Bei Planspielen bestimmt das Szenario die Mathematik. Eine allgemeine Regel wie „ein Spiel je Lernbereich“ gibt es deshalb nicht; ein Spiel deckt ab, was sein Szenario trägt, mal einen Lernbereich, mal mehrere. Gemeinsam ist allen die Gliederung:

- **Gliederung: Spiel, Stufe, Kapitel, Checks** (Autor, 2026-12-20, einheitlich für alle Planspiele). Ein Planspiel (Die Bude, Velotec führen) gliedert sich in Stufen, eine Stufe in Kapitel, und jedem Kapitel sind Checks zugeordnet. Die Ebenen haben getrennte Aufgaben:
  - **Stufe:** ein Abschnitt des Aufstiegs mit neuer Mathematik und eigenem Schauplatz bzw. eigener Lage (Bude: Schulfest, Oktoberfest, Las Vegas; Velotec: Werkstatt, Patentinhaberin, Konzern). Später hängen Aufstieg und Sperre an der Stufe. Eine Stufe hat keine eigenen Checks, ihre Checks ergeben sich aus ihren Kapiteln. Jedes Planspiel hat mindestens eine Stufe, auch wenn es nur eine braucht. Stufen nicht künstlich anlegen: Eine neue Stufe braucht neue Mathematik.
  - **Kapitel:** die spielbare Einheit, je Stufe ab 1 nummeriert. Kernkette und Seitenkapitel liegen innerhalb einer Stufe.
  - **Checks:** nur am Kapitel, als Spielzug- und Voraussetzungs-Checks (siehe „Zwei Rollen“). Daran hängen Anzeige in der Übersicht, Rücksprung ins Training und später die Freischaltung.
  In den Prototypen heißt das einheitlich `STUFEN` (`key`, `name`, `thema`, Kapitel) und je Kapitel `nr`, `title`, `kurz`, `stufe`, `checks` mit `zug` und `vor`.
- **Gestaltung der Stufen und der Startseite** (Autor, 2026-12-20). Jedes Planspiel behält sein eigenes Aussehen und seine eigenen Bildschirme. Gemeinsam ist:
  - **Jede Stufe hat ein eigenes Erscheinungsbild:** Hintergrundfarbe und Kulisse wechseln, sodass man sofort sieht, wo man ist. Der Aufbau der Bildschirme und die Farben der Daten (Kurven, Gewinn, Verlust) bleiben gleich. Bude: Schauplätze Schulfest, Oktoberfest, Las Vegas. Velotec: Werkstatt (warm, Lochwand, Werkhalle), Patentinhaberin (Blaupause, technische Zeichnung), Konzern (Graphit, Bürotürme).
  - **Startseite:** Kennzeile „Planspiel · Gebiet“, Titel, kurze Einleitung, dann je Stufe die Kopfzeile „Stufe N · Name“ mit dem Thema daneben und die Kapitelkarten mit ihren Checks. Die Startseite steht im Erscheinungsbild der ersten Stufe.
  - **Kapitelkarten** nennen die Checks einheitlich mit Name und Kurztext („Gerechnet wird: …“, „Vorausgesetzt: …“ nur, wenn es Voraussetzungen gibt).
  - **Kein „alle am Stück“ auf der Startseite** (Autor, 2026-12-20): Gespielt werden Kapitel. Den Lauf über alle Kapitel einer Stufe gibt es nur noch intern (Team an der Bude, Sprungmarken zum Prüfen).
- **Kapitel als Einheit.** Jedes Kapitel nennt die `check_id`s, die es braucht. Einheitlich für alle Planspiele (Autor, 2026-12-19): Ein Kapitel hat Nummer, Titel, Kurztext, Spielzug- und Voraussetzungs-Checks; in der Auswahl ist jedes Kapitel direkt anwählbar. Sperren (erst dieses, dann jenes) und Übergänge zwischen Kapiteln kommen später darüber. Zuerst wird das Spiel allein festgezogen; Varianten zu zweit bleiben aufbewahrt, stehen aber nicht in der Auswahl. Bei der Bude: Stufe Schulfest Zufallsgrößen, Stufe Oktoberfest Binomialverteilung. Die Plattform muss nur diese Liste kennen (Anzeige in der Übersicht, Sperre, Rücksprung ins Training). Kombinationen konfiguriert niemand.
- **Zwei Rollen je Kapitel.** Spielzug-Checks sind die, die im Kapitel gerechnet werden; zu ihnen führt der Rücksprung ins Training. Voraussetzungs-Checks braucht man nur, um die Lage zu verstehen, oder das Spiel übernimmt ihren Schritt (bei Velotec das Aufstellen der Gewinnfunktion).
- **Kernkette und Seitenkapitel.** Die Kernkette trägt die Progression. Ein Seitenkapitel ist einzeln spielbar und darf ein anderes Gebiet mitbringen; wer dessen Checks nicht hat, lässt es aus.
- **Checks herausnehmen** geht nicht frei wie bei Arcade, weil die Mathematik der Spielzug ist. Zwei gröbere Wege: Kapitel auslassen, deren Checks nicht zur Stoffauswahl gehören; oder einen Rechenschritt vom Spiel übernehmen lassen (an der Bude schon so: $\sigma(X)$ ist freiwillig).
- **Mehrere Lernbereiche über die Progression.** Spätere Stufen bringen den späteren Lernbereich mit (Bude: Schulfest Zufallsgrößen, Oktoberfest Binomialverteilung, Las Vegas Hypothesentest; Velotec: später Produktlebenszyklus). Wer im Unterricht noch nicht so weit ist, spielt die frühen Stufen vollständig.
- **Gebietsübergreifend** nicht als ein großes Spiel, sondern als Verbund einzeln spielbarer Planspiele in einer Welt (ein Unternehmen mit Abteilungen: Vertrieb Analysis, Produktion Lineare Algebra, Qualitätssicherung Stochastik, Finanzen Finanzmathematik), dünn gekoppelt über eine gemeinsame Kasse. Entscheidung erst, wenn mehrere Planspiele stehen.

## Prototyp: Die Bude

Planspiel zu Zufallsgrößen und Binomialverteilung. Eine Datei, per Doppelklick lauffähig (MathJax vom CDN), nichts wird gespeichert.

- **Spielzug:** Glücksrad mit 12 gleich großen Feldern entwerfen (Einsatz $e$, bis zu drei Preisstufen mit Anzahl und Auszahlung, Schritte 0,50 €). $X = e - A$ ist der Gewinn der Bude je Spiel.
- **Besuchergruppen mit offenen Regeln, zwei Stufen je Gruppe:** Ab der unteren Stufe kommen 60 % der Gruppe, ab der oberen alle. Familien: 4 bzw. 6 der 12 Felder zahlen mindestens den Einsatz aus, und ein Feld bringt mindestens das Doppelte. Rechner: Auszahlungsquote $E(A)/e$ von 60 % bzw. 75 %. Zocker: Hauptgewinn vom 5- bzw. 8-Fachen des Einsatzes. Von denen, die kommen, spielt der Anteil $1 - e/3$, $1 - e/5$ bzw. $1 - e/6$.
- **Einstieg:** Am ersten Tag übernimmt man ein fertiges Rad (1 € Einsatz, 4 × 1 €, 2 × 2 €; $E(X) \approx 0{,}33$ €). Es läuft, lässt sich aber verbessern: Am Kindertag bringt es 75 % des besten Angebots.
- **Kalkulation:** Vor dem Öffnen $E(X)$ und freiwillig $\sigma(X)$ eintragen, ein Versuch, auf Cent. Richtig: je 10 € Prämie und die Prognose (Erwartung, Band $\mu \pm 2\sigma$) im Kassenverlauf. Das Spiel zeigt vorher keine Kennzahl an.
- **Risiko:** Lässt sich eine Auszahlung nicht aus der Kasse zahlen, schließt die Bude für den Tag (Startkasse 30 €).
- **Abrechnung:** Rechnung als Formel, erwarteter und tatsächlicher Tagesgewinn, Pleiterisiko des eigenen Rads, bestes Angebot des Tages (per Durchprobieren, bewertet nach dem mittleren Gewinn einschließlich Pleite bei der eigenen Kasse).
- **Anschluss an die Hauptinhalte:** Ist die Kalkulation falsch, nennt die Abrechnung das Fehlerbild ($E(A)$ statt $E(X)$, Vorzeichen, Nieten vergessen, Varianz statt $\sigma$), verlinkt das Training des Spielzug-Checks und erlaubt, den Tag einmal mit einem anderen Rad zu wiederholen.
- **Stufen und Kapitel:** Die Bude steigt in Stufen auf (Schulfest, Oktoberfest; Las Vegas geplant), jede mit eigenem Schauplatz und eigener Mathematik. Jeder Tag einer Stufe ist ein Kapitel mit Spielzug- und Voraussetzungs-Checks als `check_id`s. In der Auswahl steht jedes Kapitel einzeln (eigene Startkasse 30 €); die Budenwoche am Stück spielt nur noch das Team (`?zuzweit`). Team und Duell sind aufbewahrt (Schalter `?zuzweit`, nur Schulfest).
- **Budenwoche am Schulfest (allein oder als Team an einem Rechner), 3 Tage:** Kindertag mit übernommenem Rad; Auflage (Quote mindestens 60 %, sonst 40 € Strafe); Finale gegen eine Konkurrenzbude (das bessere Angebot bekommt 70 % einer Gruppe).
- **Festwoche am Oktoberfest, 4 Tage** (Bühnenrad, gesucht ist je Tag eine Größe der Binomialverteilung; für genau den richtigen Wert gibt es 20 € Prämie, Werkzeug im Spiel):
  1. *Die Abendshow* (bv06; vorausgesetzt bv02, bv03): 60 Drehs, $p=\frac{2}{12}$, kleinste Bärenbestellung mit mindestens 95 %; fehlt ein Bär, bricht die Show ab (halbe Gage). Binomial-Rechner.
  2. *Das große Zelt* (bv07, bv09; vorausgesetzt bv01): 600 Drehs, $p=\frac{1}{12}$. Erst $\mu$ und $\sigma$ der Lebkuchenherzen eintragen (je 10 €, Erwartung bzw. Band im Verlauf nur bei richtigem Wert), dann ein Intervall $[\mu-c;\,\mu+c]$ zusagen, das mit mindestens 95 % hält: 1 € Aufschlag je Herz Spielraum, 60 € Strafe, wenn die Zahl außerhalb liegt. Rechner für $P(a\le X\le b)$.
  3. *Hauptgewinn live* (bv06; vorausgesetzt bv02): kleinste Zahl von Drehs, sodass mit mindestens 90 % ein Hauptgewinn ($p=\frac{1}{12}$) fällt; 1,50 € je Dreh, ohne Hauptgewinn halbe Gage. Binomial-Rechner.
  4. *Stromausfall* (bv05, bv04; vorausgesetzt bv02): kein Rechner, nur zwei Histogramme ($n=36$, $p=\frac{2}{12}$). Kleinste Bärenbestellung mit mindestens 90 % aus dem kumulierten Histogramm; Wette des Wirts (+20 €, wenn 4 bis 8 Treffer, sonst −40 €) annehmen oder ablehnen aus dem Histogramm der Einzelwahrscheinlichkeiten.
  Die Abrechnung zeigt die Rechnung, eine Tabelle rund um Wahl und Ziel und bei falscher Wahl den Hinweis mit Link ins Training des passenden Spielzug-Checks.
- **Budenduell (zu zweit, 3 Tage, Schulfest):** verdeckter Entwurf nacheinander, dann beide Buden am selben Besucherstrom.
- **Gestaltung:** „Rummel bei Nacht“ (Lichterketten, Schulsilhouette, Leuchtfarben je Besuchergruppe). Das Rad dreht je Spiel auf das gezogene Feld, die Kassenanzeige springt mit, der Kassenverlauf läuft als Leuchtlinie neben Erwartungsgerade und Band $\mu \pm 2\sigma$; im Entwurf gibt es ein Probedrehen ohne Wertung. Farben und Kulisse hängen an einem austauschbaren Schauplatz (ausgearbeitet: Schulfest; Oktoberfest mit grober Kulisse; Farbprobe: Las Vegas).
- **Prüfen:** Die Spiellogik steht ohne DOM am Anfang des Skripts. Sprungmarken `#kapitel=1` bis `3` (Schulfest), `#oktoberfest/kapitel=1` bis `4` (mit `/sim` oder `/report` gleich mit der richtigen Wahl, mit `?falsch` knapp daneben), `#design`, `#sim`, `#report`, `#show`, `#showsim`, `#showreport`, `#duel`, `#final`; `?fast` beschleunigt die Simulation.
- **Aufbau:** `planspiele/bude/README.md` (Phasen, Stellschrauben, Schauplätze, Sprungmarken); wer am Prototyp arbeitet, liest sie zuerst und pflegt sie mit.
- **Balancing (nachgerechnet mit `pruefe_logik.py`, Startkasse 30 €):** Rechnung und Simulation stimmen überein. Das beste Angebot wechselt von Tag zu Tag: Kindertag 5 × 1,50 € und 1 × 3,50 € bei 1,50 € Einsatz (68,13 €); Auflage 11 × 0,50 € und 1 × 12,50 € bei 2,50 € (63,48 €, Pleiterisiko 1,4 %), dicht gefolgt von vier anderen Bedienmustern; Finale 1 × 20,50 € bei 2,50 € (erwartet 113,60 €, mit Pleiterisiko 22,9 % im Mittel 94,43 €). Nach bloßer Erwartung läge an der Auflage und im Duell jeweils ein riskanteres Rad vorn, das im Mittel weniger bringt. Oktoberfest (erwarteter Ertrag einschließlich Prämien; die genau richtige Wahl liegt jeweils vorn): Abendshow 15 Bären 88,31 € (nächstbeste 68,76 €); Zelt $c=13$, also $[37;63]$ mit 95,44 %, 111,26 € ($c=12$ hält nur zu 93,58 %; nächstbeste 92,79 €); Live 27 Drehs 74,73 € (90,46 %, 26 nur 89,59 %; nächstbeste 64,40 €); Stromausfall 9 Bären (93,48 %, 8 nur 86,68 %) und Wette annehmen ($P(4\le X\le 8)=0{,}7391$, Erwartung +4,34 €) 103,08 € (nächstbeste 98,74 €).

Offen an der Bude: von Hand durchgespielt und mit Lernenden erprobt ist noch nichts. Die Stufen bleiben Schwellen; das ist gewollt, weil eine Schwelle genau zu treffen der Check „fehlender Wert bei gegebenem Erwartungswert“ ist.

**Geplanter Ausbau (besprochen 2026-12-19; Stufe Oktoberfest gebaut 2026-12-20, der Rest offen):**

- **Aufstieg über Stempel, nicht über Geld (vom Autor zurückgestellt).** Ein Kapitel gibt einen Stempel, wenn die Kalkulation im ersten Versuch stimmt; Kapitel sind wiederholbar. Wer alle Stempel einer Stufe hat, spielt einen Prüfungstag ohne Hilfen und steigt auf. Geld bleibt die Wertung, weil eine Pleite auch bei richtiger Rechnung vorkommt.
- **Stufen und Kapitel** (Zahlen nachgerechnet; `zg` = `stochastik__zufallsgroessen__`, `bv` = `stochastik__binomialverteilung__`, `ht` = `stochastik__hypothesentests__`):

| Stufe | Kapitel | Spielzug-Checks | Beispielzahlen |
|---|---|---|---|
| Schulfest | Übernommene Bude, Kindertag | zg02, zg03 | gebaut |
| | Auflage | zg04 | gebaut |
| | Sponsor: zwei Preise und Quote vorgegeben, Felderzahlen gesucht | zg05 | offen |
| | Doppeldreh: Auszahlung nach Trefferzahl in zwei Drehs | zg01 | offen |
| | Prüfung: Finale gegen Krause | zg02, zg04 | gebaut (ohne Prüfungsrolle) |
| Oktoberfest | Abendshow: Bären bestellen | bv06 | gebaut: $n=60$, $p=\frac{1}{6}$, 15 Bären (96,6 %), 14 reichen nur zu 93,5 % |
| | Großes Zelt: Intervall über $\mu$ und $2\sigma$-Umgebung | bv07, bv09 | gebaut: $n=600$, $p=\frac{1}{12}$: $\mu=50$, $\sigma\approx 6{,}77$, $[37;63]$ mit 95,4 % |
| | Hauptgewinn live: $n$ gesucht | bv06 | gebaut: mindestens ein Hauptgewinn mit 90 %: 27 Drehs |
| | Stromausfall: Histogramme ablesen | bv05, bv04 | gebaut: $n=36$, $p=\frac{1}{6}$, 9 Bären mit 90 %, Wette auf $P(4\le X\le 8)=0{,}7391$ |
| Las Vegas | Radprüfung mit gegebener Regel | ht01 | $n=120$, $H_0\colon p=\frac{1}{12}$, verwerfen ab 16 Treffern: $\alpha=4{,}14\,\%$, $\beta=13{,}35\,\%$ bei $p=\frac{1}{6}$ |
| | Eigene Regel zu $\alpha=5\,\%$ | ht02 | $n=240$: verwerfen ab 28 Treffern ($\alpha=4{,}50\,\%$) |
| | Testumfang kaufen | ht03 | $\beta\le 10\,\%$ bei $p=\frac{1}{6}$: $n=132$ (in 12er-Schritten) |

Voraussetzungs-Checks: bv01, bv02 und bv03 fürs Oktoberfest (je Kapitel siehe oben), bv03 für Las Vegas, `stochastik__mehrstufige-zufallsexperimente__05` für den Doppeldreh.

## Spielhalle: Einstieg der Arcade-Spiele

Entschieden vom Autor (2026-12-20), am selben Tag gebaut: Seite `/spielhalle/`, verlinkt im Drei-Punkte-Menü der Kopfzeile; Aufbau in `spielhalle/README.md`. Die Arcade-Spiele liegen seitdem unter `spielhalle/<spiel>/` statt unter `docs/prototypen/` und haben keine eigene Stoffauswahl mehr.

- **Eigene Seite „Spielhalle“**, nicht auf der Lernbereichsübersicht: Arcade-Spiele mischen Checks aus allen Gebieten und Lernbereichen. Die Planspiele (feste Kapitel) stehen nicht in der Spielhalle.
- **Auf der Seite:** die Spiele als Kacheln (Name, ein Satz zum Spiel, ein Merkmal wie Tempo, rundenbasiert oder Handy; keine ausführliche Anleitung), darunter die Stoffauswahl, dann „Los“. Spiel und Stoff lassen sich in beliebiger Reihenfolge wählen.
- **Zentrale Stoffauswahl** über alle Gebiete: Gebiet, Lernbereich, Checks; ein Lernbereich ganz an- und abwählbar; Zähler für Checks und Fragen. Ein Baustein für alle Arcade-Spiele, die Spiele selbst wählen keinen Stoff mehr. Die Auswahl merkt sich der Browser (Spiel wechseln ohne neue Auswahl) und steht in der URL (später teilbar, etwa als Umfang einer Klausur; vgl. Stoffauswahl in `lernformate.md`).
- **Das Spiel zeigt den Stoff in eigener Optik** (Revier: Karte mit Kontinenten, Spurt: Sektoren, Rotstift: Stapel) mit einem Link „Stoff ändern“ zurück in die Spielhalle.
- **Reihenfolge der Fragen in allen Arcade-Spielen gleich** (entschieden 2026-12-20): gemischt über die ganze Auswahl, jeder Check einmal je Runde in zufälliger Reihenfolge, dann neu gemischt (`Stoff.reihum` in `spielhalle/stoff.js`). Gründe: Erkennen, welcher Check gefragt ist, gehört zur Kompetenz (verschachteltes Üben, wie im Abitur); und bei großer Auswahl kommen auch in kurzen Läufen alle Checks dran. Im Revier wählt man die Frage über das Feld selbst; die Regionen bleiben dort nach Lernbereich geordnet (Kontinente).
- **Verlassen** (Autor, 2026-12-20): Aus jedem Spiel geht es jederzeit zurück in die Spielhalle; während einer Partie fragt der Browser mit seiner üblichen Meldung nach, ob man die Seite verlassen will: „← Spielhalle“ im Startbild, ✕ in der Kopfzeile während des Spiels, „Zur Spielhalle“ in der Auswertung.
- **Grenzen je Spiel:** Jedes Spiel nennt, was es verträgt; darunter sperrt die Spielhalle „Los“ oder gibt einen Hinweis. Gesetzt: Spurt und Rotstift ab 1 Check, Revier ab 2 Checks mit Hinweis unter 4.
- **Daten:** Die Spiele laden die Testfragen der Auswahl zur Laufzeit aus `test/` (`spielhalle/stoff.js`); den früheren Erzeugungsschritt (`build_fragen.py`, `fragen.js` je Spiel) gibt es nicht mehr.
- **Namen:** Spurt, Revier, Rotstift (der Lauf hieß bis 2026-12-20 „Lauf mit Spuren“). Die mitlaufenden Schatten im Spurt sind Beiwerk, nicht der Kern des Spiels.

## Prototyp: Spurt

Erster Arcade-MVP auf den Testfragen, allein spielbar, mit jeder Stoffauswahl aus der Spielhalle (zuerst erprobt mit der Binomialverteilung, 9 Checks, 90 Fragen). Im Browser gespeichert werden nur die beste Strecke und wie oft eine Frage schon gestellt wurde.

- **Ablauf:** Sprint (Funken einsammeln, Sperren ausweichen, reines Reagieren), dann bremst der Lauf zur Frage in Zeitlupe. Vier Tore in vier Spuren sind die Antworten; Spur wählen, durchstarten. Ein Sektor sind vier Fragen, gemischt aus dem Stoff (bis 2026-12-20: vier Fragen eines Checks, in der Reihenfolge der Stoffauswahl); mit jedem Sektor steigt das Tempo.
- **Kosten:** Ein Treffer bringt Schwung (×1,0 bis ×4,0; er vervielfacht Strecke und Tempo). Während der Frage hält der Schwung eine Lesezeit lang (6 s plus Textlänge), danach klingt er langsam ab; erzwungen wird keine Antwort. Eine Niete kostet den ganzen Schwung und einen von drei Energiepunkten (fünf Treffer in Folge geben einen zurück). Ohne Energie endet der Lauf.
- **Rückmeldung bei einer Niete:** richtige Antwort und der zum gewählten Distraktor hinterlegte Fehler (`fehler` der Testfrage); das Spiel wartet.
- **Die Idee dahinter, „Dem Zufall davon“:** 60 Schatten laufen mit und raten jede Frage ($p = 0{,}25$). Wer weniger Treffer hat als du, fällt auf der Strecke zurück. Am Horizont steht der Rateberg, die Verteilung $B(n;\,0{,}25)$ nach $n$ Fragen, mit den 60 Schatten als Punkten in ihren Balken und einem Lichtstrahl bei deiner Trefferzahl. Die Platzierung ist damit eine anschauliche Fassung von $P(X \geq k)$.
- **Auswertung:** Galtonbrett, dessen Stufen die Fragen des Laufs sind (Treffer rechts, Niete links): 2 000 ratende Schatten gegen den eigenen Pfad, darunter Häufigkeiten und Bernoulli-Formel im Vergleich, dazu $\mu$, $\sigma$ und $P(X \geq k)$ der Ratenden. Ein Satz erklärt, warum die Schatten binomialverteilt sind, man selbst aber nicht (Check 1). Darunter Treffer je Check und ein Link ins Training des schwächsten Checks.
- **Prüfen:** Logik ohne DOM am Anfang des Skripts; Sprungmarke `#finale` (oder `#finale=36`) zeigt die Auswertung mit ausgewürfeltem Lauf.
- **Aufbau:** `spielhalle/spurt/README.md` (Dateien, Phasen des Spiels, Stellschrauben, Speicher, bekannte Lücken); wer am Prototyp arbeitet, liest sie zuerst und pflegt sie mit.

Offen am Spurt: mit Lernenden nicht erprobt; Balancing (Lesezeit, Abklingen, Sprinttempo) nur grob gesetzt; lange Antworten sind am Handy eng; der Sprint trägt selbst keine Mathematik; der Link führt bisher nur auf die Trainingsseite des Lernbereichs, nicht zum Check.

## Prototyp: Revier

Zweiter Arcade-MVP auf den Testfragen, als Gegenstück zum Spurt: rundenbasiert, ohne Zeitdruck, mit eigener Wahl des Checks und einer Computergegnerin. Erprobt mit Zufallsgrößen und Binomialverteilung (14 Checks, 140 Fragen) als zwei Kontinenten einer Karte; jeder Lernbereich der Stoffauswahl ist ein Kontinent. Gespeichert werden der beste Endstand je Stufe und wie oft eine Frage schon gestellt wurde.

- **Karte:** Sechseckfelder, jede Region ist ein Check mit fünf Feldern, jeder Lernbereich ein Kontinent. Das eigene Heimfeld liegt unten in der Mitte, das der Gegenseite oben.
- **Zug:** Feld wählen (und damit den Check): ein Feld an der eigenen Grenze oder ein freies Feld in einer Region, in der man noch kein Feld hält. Damit ist jeder Check vom ersten Zug an erreichbar, solange in seiner Region ein Feld frei ist; gegnerische Felder fallen weiterhin nur von der Grenze aus. Dann Frage beantworten, dann den Einsatz wählen. Danach zieht die Gegenseite.
- **Einsatz:** Vorposten (Treffer +1, Niete ±0), Lager (+2, −1), Festung (+3, −3). Ein Treffer baut das Feld in dieser Stärke; eine Niete kostet Stärke der eigenen Felder nahe am Ziel, und was die Felder nicht decken, bleibt als Abzug im Punktestand stehen (der Stand kann negativ werden). Ein gegnerisches Feld fällt nur, wenn der Einsatz mindestens seine Stärke hat, sonst wird es geschwächt.
- **Wertung:** Summe der Feldstärken, dazu 2 Punkte je Region mit mindestens einem eigenen Feld und weitere 3 je vollständig gehaltener Region, abzüglich des Abzugs aus Nieten. Die 2 Punkte belohnen Breite: Wer einem Check ausweicht, lässt sie liegen. In der Simulation greifen Spieler damit im Mittel 12 von 14 Checks an (vor dem Umbau 6 bis 7, die Checks am Kartenrand fast nie). Gespielt werden je nach Kartengröße 8 bis 24 Runden.
- **Gegenseite mit offenen Regeln:** drei Stufen mit fester Trefferwahrscheinlichkeit und gemischtem Einsatz (Zauderin 45 %, meist Vorposten; Taktikerin 60 %, meist Lager; Strategin 70 %, Lager und Festung gleich oft). Der gemischte Einsatz verhindert, dass nur Festungen eine Rückeroberung überstehen. Sie würfelt, statt Fragen zu beantworten, vervollständigt eigene Regionen und bricht deine auf.
- **Zu zweit** (seit 2026-12-20): Statt einer Stufe lässt sich „Zu zweit“ wählen. Zwei Menschen spielen an einem Gerät abwechselnd (Gelb unten, Pink oben), beide beantworten Fragen und setzen selbst; die Auswertung zeigt Kalibrierung und Checks für beide Seiten.
- **Die Idee dahinter:** Jeder Einsatz ist eine Zufallsgröße. Mit Trefferwahrscheinlichkeit $p$ bringt der Vorposten im Mittel $p$, das Lager $3p - 1$, die Festung $6p - 3$; das Lager lohnt ab $p > \tfrac12$, die Festung ab $p > \tfrac23$, und wer rät, verliert mit jedem höheren Einsatz. Das Spiel nennt die Schwellen vorher nicht; wer sie ausrechnet und seine Sicherheit ehrlich einschätzt, schneidet besser ab. Die Karte trägt diese Schwellen: Im Selbsttest ist bei jeder Stufe unter $p = \tfrac12$ der Vorposten, dazwischen das Lager und über $\tfrac23$ die Festung der beste feste Einsatz (vor dem Umbau vom 2026-12-19 lohnte die Festung schon ab etwa 50 %, weil Verluste gekappt waren und nur Festungen hielten). Die Idee „Sicher oder nicht?“ ist damit hier aufgegangen.
- **Rückmeldung bei einer Niete:** richtige Antwort und der zum gewählten Distraktor hinterlegte Fehler; das Spiel wartet.
- **Auswertung:** Zusammensetzung des Endstands (Feldstärken, Regionen mit eigenem Feld, vollständige Regionen, Abzug), Kalibrierung je Einsatz (wie oft gesetzt, Trefferquote, Urteil gegen die Schwelle), die drei Erwartungswerte als Geraden mit den eigenen Quoten als Punkten und der Herleitung, „dieselben Antworten, anderer Einsatz“ (was immer Vorposten, immer Lager, immer Festung gebracht hätte), Tabelle je Check mit Link ins Training des schwächsten Checks und der Liste der nie angegriffenen Checks.
- **Aufbau und Prüfen:** `spielhalle/revier/README.md` (Sprungmarken `#test` für den Balancing-Selbsttest, `#auto` für einen automatischen Durchlauf, `#finale`).

Offen am Revier: mit Lernenden nicht gespielt; Balancing nur über den Selbsttest gesetzt (simulierte Spieler mit fester Trefferquote); Ausweichen bleibt möglich: Alle Checks sind erreichbar und bringen Punkte, das Spiel erzwingt aber nichts; am Handy ist die Karte schiebbar, aber nur im Rahmen von 390 px geprüft, nicht am Gerät; auf sehr kleinen Karten (2 bis 3 Checks) verliert eine Seite öfter alle Felder.

## Prototyp: Rotstift

Dritter Arcade-MVP auf den Testfragen, das Format fürs Handy: Hochformat, ein Stapel aus 12 Zetteln, etwa drei Minuten, ohne Uhr. Man beantwortet nicht, man korrigiert. Erprobt mit Bedingten Wahrscheinlichkeiten, Linearen Funktionen und Zinseszinsrechnung (21 Checks, 210 Fragen), gemischt über drei Gebiete. Gespeichert werden Bestwert, Zahl der Stapel, die Vier-Felder-Tafel über alle Stapel und wie oft eine Frage schon gestellt wurde.

- **Zettel:** eine Frage mit genau einer Antwort in Tinte. Abhaken (nach rechts wischen) oder anstreichen (nach links); 5 bis 7 der 12 Antworten sind falsch (einer der drei Distraktoren).
- **Stufe 2, nur nach einem richtig angestrichenen Fehler:** die Korrektur. Man wählt die richtige Antwort aus drei (die richtige und die beiden übrigen Distraktoren). Den Fehler selbst benennt danach der Rotstift am Rand (`fehler`-Text des gezeigten Distraktors).
- **Wertung:** richtiges Urteil 10 Punkte, in Serie bis 20; Korrektur 15; Fehlalarm (Richtiges angestrichen) −5; ein durchgewinkter Fehler bringt nichts. Nachgerechnet: Würfeln, alles anstreichen und alles abhaken landen gleichauf bei etwa 23 % der Punkte, wer drei Viertel sicher kann, bei etwa 75 %.
- **Rückmeldung:** Der Rotstift zeichnet die Wahrheit (Kringel oder Haken) und schreibt Fehlertext und richtige Antwort an den Rand. Bei einem Fehlurteil wartet das Spiel.
- **Die Idee dahinter:** Die Auswertung ist die Vier-Felder-Tafel der eigenen Korrektur, $A$: Antwort ist falsch, $B$: angestrichen. Daraus die Quote gefundener Fehler $P_A(B)$, die Fehlalarmquote $P_{\overline{A}}(B)$ und $P_B(A)$ gegen $P(A)$. Wer würfelt, streicht Falsches und Richtiges gleich oft an; dann sind $A$ und $B$ stochastisch unabhängig und ein Strich sagt nichts. Der Abstand der beiden Quoten misst, was der eigene Rotstift wert ist. Die Zettel fliegen sichtbar in ihre Felder; über mehrere Stapel lässt sich die Tafel aufsummieren.
- **Diagnose:** Tendenz „zu streng“ oder „zu milde“, die durchgewinkten Fehler mit Fehlertext (vermutlich die eigenen Fehlvorstellungen), Fehlalarme, falsch korrigierte Fehler und je betroffenem Check ein Link ins Training.
- **Aufbau und Prüfen:** `spielhalle/rotstift/README.md` (Sprungmarken `#test`, `#spiel`, `#korrektur`, `#auto`, `#finale`).

Verworfen: den Fehler in Stufe 2 selbst benennen (Auswahl unter den drei `fehler`-Texten der Frage). Beim Erproben war die Zuordnung zu schwer: Zwei der drei Texte gehören zu Antworten, die man nicht sieht, und die Texte sind knappe Autorennotizen; bei Begriffsfragen wird es dagegen Wortabgleich. In der Finanzmathematik sind die Texte ohnehin Korrekturhinweise („Das sind die Zinsen“). Wer das Benennen später will, braucht eigene Texte, am besten den Fehler als Rechnung („$0{,}22-0{,}18$ gerechnet“).

Offen am Rotstift: am echten Handy und mit Lernenden nicht gespielt; das Auslassen von Fragen, die ihre Auswahl vergleichen („Welcher der vier Graphen …“), ist eine Heuristik über den Wortlaut; 12 Zettel sind für die Quoten eine kleine Stichprobe; stochastische Unabhängigkeit setzt die Auswertung voraus, ohne dass jede Stoffauswahl sie enthält.

## Prototyp: Velotec führen

Zweites Planspiel, Gebiet Analysis. Du leitest die Velotec GmbH aus den Skripten zu ökonomischen Funktionen und ertragsgesetzlichen Kostenfunktionen (Fahrradanhänger, 1 ME = 100 Anhänger, 1 GE = 1 000 €, Ausgangslage $K(x)=0{,}5x^3-6x^2+30x+48$). Mit dem Autor abgestimmt am 2026-12-19.

- **Spielzug:** Je Quartal eine bindende Entscheidung: Menge im Polypol, Preis im Monopol, produzieren oder stillstehen, Auftrag annehmen oder ablehnen. Das Spiel gibt Funktionen oder Daten, aber keine Kennzahl.
- **Warum Rechnen besser ist als Probieren:** Das Gewinnmaximum ist flach (im Monopol der Ausgangslage 229,5 GE bei 5 ME statt 240 GE bei 6 ME), deshalb liegt der Unterschied an anderen Stellen:
  - Scharfe Schwellen: Bei einem Marktpreis von 15 GE/ME verliert Weiterproduzieren 29,3 GE und Stillstand 48 GE, bei 11 GE/ME ist es umgekehrt (53,9 gegen 48 GE). Die Grenze ist das Betriebsminimum 12 GE/ME.
  - Fallen, in denen die Intuition irrt: Steigen die Fixkosten, bleibt der Cournotsche Punkt; Erlösmaximum und Stückkostenminimum sind nicht das Gewinnmaximum; eine Kampagne lohnt nur, wenn der Gewinnzuwachs ihre Kosten übersteigt.
  - Kalkulation wie an der Bude: Wer vorab Kennzahlen (z. B. $G_{max}$, Gewinnschwelle) richtig einträgt, bekommt Prämie und Prognose.
  - Jedes Quartal neue Bedingungen und je Durchlauf andere Koeffizienten, damit sich niemand herantastet.
- **Progression in drei Stufen** (seit 2026-12-20 im Prototyp): Werkstatt (Polypol: erst ablesen, dann berechnen), Patentinhaberin (Monopol: Preis setzen), Konzern (Funktionen mit Parameter). Das ist die Reihenfolge der Checks; der Aufstieg soll an richtiger Kalkulation hängen, nicht am Kontostand (noch nicht gebaut).
- **Animation:** Das Quartal läuft Einheit für Einheit: Erlös- und Kostenkurve wachsen, die Fläche dazwischen ist der Gewinn (grün) oder Verlust (rot), daneben die Gewinnkurve. Wer zu viel produziert, sieht den Gewinn nach dem Höchststand wieder fallen. Die Fassung mit Grenzerlös- und Grenzkostenbalken je Einheit ($E'(x)=K'(x)$ als Bild) war dem Autor zu schwer zu lesen; sie bleibt eine Idee für eine Vertiefung, in der man anhand der Grenzfunktionen entscheidet (passt zu OF 03).

Stufen und Kapitel (Check-Nummern: OF = `analysis__ganzrationale-oekonomische-funktionen__NN`, EK = `analysis__ertragsgesetzliche-kostenfunktionen__NN`, PLZ = `analysis__produktlebenszyklus__NN`):

| Stufe | Kapitel | Entscheidung | Spielzug-Checks | Voraussetzung |
|---|---|---|---|---|
| Werkstatt | 1 Lehrjahr | Menge ablesen, nur Graphen von $E$, $K$, $E'$, $K'$, $k$, $k_v$ | OF 02, OF 03, EK 03 | |
| | 2 Polypol | Menge bei festem Marktpreis | OF 04 | OF 01 |
| | 3 Preiskampf | produzieren, drosseln oder stillstehen; Zusatzauftrag annehmen | EK 04 | OF 04 |
| Patentinhaberin | 1 Das Patent | Preis setzen (Cournotscher Punkt), dann Miete, Kampagne, Patentende | OF 05 | OF 04 |
| | 2 Der Lebenszyklus (geplant) | siehe unten | PLZ 02 bis 05 | PLZ 01, OF 05 |
| Konzern | 1 Aluminium | Limit für den schwankenden Parameter $a$ festlegen; Parameter für eine Preisuntergrenze wählen | OF 06, EK 06 | OF 04, EK 04 |

Gebaut sind die fünf Kapitel außer dem Lebenszyklus (siehe unten). Nicht untergebracht sind EK 01, 02 und 05 (Verlauf prüfen, Kostenfunktion aufstellen): als Spielzug schwach, lieber weglassen als ein Kapitel erzwingen.

**Produktlebenszyklus (Vorschlag, noch nicht gebaut):** Er passt in die Stufe Patentinhaberin, weil das Patent ein Produkt mit begrenzter Lebensdauer ist: Nach dem Cournotschen Punkt folgt der Absatz des Faltanhängers einer Lebenszyklusfunktion bis zum Patentende. Mögliche Spielzüge: Kapazität auf den höchsten Absatz je Quartal auslegen (Hochpunkt, PLZ 03), Werbung dort einsetzen, wo der Absatz am stärksten wächst, und das Nachfolgemodell dort starten, wo er am stärksten fällt (Wendepunkte, PLZ 02), die Gesamtproduktion so planen, dass am Ende kein Lager übrig bleibt (Gesamtabsatz als Fläche, PLZ 04 abschätzen, PLZ 05 mit Integral). Wächst das zu mehreren Kapiteln, kann es eine eigene vierte Stufe werden (etwa „Neues Modell“).

Die Auswahl zeigt je Stufe ihre Kapitel; jede Stufe hat ein eigenes Erscheinungsbild (siehe „Zuschnitt der Planspiele“). Die Sprungmarken zum Prüfen spielen weiterhin alle 14 Quartale hintereinander, dabei wechselt das Erscheinungsbild mit der Stufe.

Seitenkapitel, nur als Idee für später: Helmmarkt (Marktpreis aus dem Gleichgewicht vorhersagen, Marktgleichgewicht), Stückliste (Rohstoffe für die geplante Menge bestellen, mehrstufige Produktionsprozesse), Wareneingang (Lieferung annehmen oder reklamieren, Hypothesentest). Kein Kapitel zur Finanzmathematik.

Stand des Prototyps (2026-12-20): eine Datei, per Doppelklick lauffähig (MathJax vom CDN), nichts wird gespeichert. 14 Quartale in drei Stufen, je Kapitel spielbar.

- **Kapitel 1, Lehrjahr (3 Quartale):** Die Werkstatt hat kein Controlling: keine Terme, kein Rechner, nur ein großes Diagramm mit engem Gitter. Menge aus $E$ und $K$ ablesen (größter Abstand), aus $E'$ und $K'$ (zweiter Schnittpunkt; hier lebt die Grenzbetrachtung), aus $K'$, $k$ und $k_v$ bei einem Preis zwischen den Preisuntergrenzen (produzieren oder stillstehen). Kalkulation mit Ablesetoleranz: Gewinnschwelle, $G_{max}$, Menge mit den niedrigsten Grenzkosten, beide Preisuntergrenzen.

- **Kapitel 2, Polypol (2 Quartale):** Menge bei Marktpreis, danach bei gestiegenem Preis. Kalkulation: $G_{max}$.
- **Kapitel 3, Preiskampf (3 Quartale):** Preis zwischen den Preisuntergrenzen (produzieren mit Verlust schlägt Stillstand), Preis unter dem Betriebsminimum (Stillstand), Jahresvertrag zu einem Festpreis knapp über oder unter dem Betriebsoptimum gegen Verpachten ohne Fixkosten. Kalkulation: beide Preisuntergrenzen.
- **Kapitel 4, Das Patent (3 Quartale):** Preis setzen (Cournotscher Punkt), Mieterhöhung mit dem Rat, den Preis anzuheben (Falle), Kampagne mit verschobener Preis-Absatz-Funktion buchen oder nicht. Kalkulation: gewinnmaximale Menge, $G_{max}$, Gewinnzuwachs.
- **Kapitel 5, Aluminium (3 Quartale):** Der Aluminiumpreis ist der Parameter $a$ vor $x$ in $K_a$. Zwei Quartale verlangen ein Limit für $a$, das zwölf Wochen lang gegen einen schwankenden Preis gilt: Zusatzschicht oder Normalschicht (Schwelle aus $G_a(x_2)-\text{Zuschlag}=G_a(x_1)$), selbst fertigen oder an einen Lizenzfertiger abgeben (Schwelle aus $G_a(x_0)=0$). Weil ein Limit, das um einige Einheiten danebenliegt, nur wenige GE kostet (durchgespielt: 4 daneben = 1,73 GE von 190), zahlt die Hausbank 20 GE Prämie für ein Quartal ohne Fehlwoche; die Wochenkurse lassen um die Schwelle etwa eine Einheit Luft, eine gerundete Rechnung genügt also, eine Schätzung nicht. Das dritte Quartal setzt $a$ vor $x^2$ (Modernisierung): $a$ so weit erhöhen, dass die kurzfristige Preisuntergrenze den Preis eines Konkurrenten erreicht, jedes Hundertstel kostet. Kalkulation: $a$ aus $G_a'(x_0)=0$, gewinnmaximale Menge für ein festes $a$, Preisuntergrenze für ein festes $a$. Der Rechner hat hier ein zweites Feld für $a$; der Lauf zeigt die Wochenkurse gegen das Limit bzw. die wandernde Kurve von $k_{v,a}$.
- **Zahlen:** vier Sätze mit einfachen Koeffizienten und bewusst krummen Lösungen (runde Werte lassen sich raten), je Start zufällig; der erste Satz ist Velotec aus dem Skript ($K(x)=0{,}5x^3-6x^2+30x+48$, Marktpreis 32). Die Gewinnfunktion steht in den Unterlagen, abgeleitet wird selbst; ob Vertrag und Kampagne sich lohnen, wird ebenfalls ausgewürfelt.
- **Planung mit Unterstützung:** Diagramm von Erlös und Kosten als feste Orientierung (eine Marke, die der Eingabe folgte und den Abstand der Kurven zeigte, hat der Autor als zu viel Hilfe gestrichen); im Monopol nennt das Spiel den Absatz zum eingetragenen Preis. Der Controlling-Rechner berechnet Funktionswerte ($E$, $K$, $G$, $k$, $k_v$ bzw. $p$, $E_K$, $G_K$) für 2 GE je Anfrage (dieselbe Anfrage im Quartal nur einmal) und löst kostenlos Gleichungen bis Grad 3 aus eingetragenen Koeffizienten. Ableiten und Aufstellen der Gleichung bleiben beim Spieler.
- **Kalkulation:** freiwillig, ein Versuch, je 10 GE Prämie. Eine Prognose wie an der Bude gibt es nicht, weil nichts zufällig ist.
- **Quartalsbericht:** Ergebnis, beste Entscheidung mit Differenz, Graph von $G$ mit beiden Punkten, Rechenweg des Controllings. **Kapitelbilanz:** „gemeistert“, wenn jede Entscheidung höchstens 2 % (oder 2 GE) unter der besten liegt und mindestens die Hälfte der Kalkulationen stimmt.
- **Aufbau und Prüfen:** `planspiele/velotec/README.md` (Sprungmarken `#plan=n`, `#lauf=n`, `#bericht=n`, `#bilanz=n`, `#finale`; Schalter `?fast`, `?satz=`, `?gut`, `?demo`).

Offen an Velotec: von Hand und mit Lernenden nicht gespielt; die Höhe der Gebühr (2 GE) ist nur gesetzt, nicht erprobt; die Stufen gliedern die Auswahl, ein Freischalten gibt es noch nicht; der Rücksprung verlinkt das Training des Spielzug-Checks in jedem Quartalsbericht, unabhängig vom Ergebnis (die Bude nur nach falscher Kalkulation); im Lehrjahr sind die Ablesetoleranzen (0,3 ME, 0,8 GE/ME, 12 GE) nur gesetzt; in Aluminium ist die Prämie für ein Quartal ohne Fehlwoche (20 GE) nur gesetzt, und das Quartal „Modernisierung“ rechnet nur das Projekt ab, nicht den laufenden Betrieb; wer den Quartalsbericht liest, kennt die Preisuntergrenzen für die folgenden Quartale (gewollt als Lernschritt, macht Quartal 4 aber leicht); im Monopol zeigt der Lauf den Erlös entlang der Preis-Absatz-Funktion, nicht den Verkauf zum festen Preis.

## Ideen

### Planspiele

- **Velotec führen** (ökonomische Funktionen, ertragsgesetzliche Kostenfunktionen): als zweites Planspiel ausgewählt, siehe „Konzept: Velotec führen“.
- **Zeitraffer** (Finanzmathematik): Entscheidungen zu Sparplan, Kredit, Sondertilgung, dann laufen die Jahre sichtbar durch. Zurückgestellt: Die Finanzmathematik bleibt bei den Planspielen vorerst außen vor.
- **Marktplatz live** (Marktgleichgewicht): Die Klasse spielt Anbieter und Nachfrager am eigenen Gerät, an der Tafel entsteht das Gleichgewicht. Mehrspieler, daher später.
- **Kurvenflug** (Funktionen, Differentialrechnung): Parameter einer Funktion so einstellen, dass ihr Graph durch Tore führt; schwere Level sind Steckbriefaufgaben.

### Arcade und Quiz (über den Kurzfragen-Pool)

- **Spurt:** Endlos-Lauf, die Spuren sind die Antworten. Für die Frage bremst das Spiel ab; eine falsche Antwort kostet mehr als eine langsame.
- **Die Leiter:** Quiz mit steigendem Einsatz und Sicherheitsstufen; Joker sind die Werkzeuge der Plattform (Tipp, Beispiel, Rechner). Kommt ohne Zeitdruck aus, Kandidat für den ersten Arcade-MVP.
- **Sicher oder nicht?:** Vor der Antwort Punkte auf die eigene Sicherheit setzen; belohnt ehrliche Selbsteinschätzung. Als Einsatz im Revier umgesetzt.
- **Rotstift:** Antwort erscheint, „stimmt“ oder „Fehler“ wischen, dann korrigieren. Als Prototyp auf den Testfragen gebaut. Offen bleibt die Fassung mit ganzen Lösungsschritten (Material: Fehlerlösungen der Arbeitsblätter).
- **Aufgabe des Tages:** eine Aufgabe täglich, für alle dieselbe, Ergebnis teilbar.
- **Klassenquiz an der Tafel:** Stoffauswahl als Link, alle antworten am Handy. Mehrspieler, daher später.

### Folgen des Kurzfragen-Pools für Arcade-Spiele

- Testfragen sind auf 10 bis 20 Sekunden ausgelegt: Ein Spiel kann nicht im Sekundentakt fragen. Das Tempo liegt zwischen den Fragen.
- Zehn Fragen je Check: Nach einigen Runden sind die Antworten bekannt. Für Begriffe und Notation ist das erwünschter Abruf, für kleine Rechnungen Auswendiglernen. Gesehene Fragen werden seltener gezogen; Rechenfragen bekommen Varianten mit anderen Zahlen direkt in den Testdateien (`test/README.md`, Abschnitt „Varianten“, erprobt an Binomialverteilung 07). Nach grober Auszählung sind rund 240 der 1 360 Testfragen reine Rechenfragen (Stochastik 36 %, Lineare Algebra 18 %, Analysis 12 %, Finanzmathematik 2 %); 61 der 136 Checks haben keine.

## Nächste Schritte

1. Testfragen auf Eigenständigkeit durchsehen und nachbessern (Grundlage des Pools, `lernformate.md`).
2. Arcade-MVPs auf den Testfragen: „Spurt“, „Revier“ und „Rotstift“ sind als Prototypen gebaut; als kleine Hülle bleibt Die Leiter. Die Spielhalle als gemeinsamer Einstieg ist gebaut (2026-12-20, Sichtung offen).
3. „Velotec führen“ sichten (alle fünf Kapitel sind gebaut) und mit Lernenden erproben.
4. Bude: Optik, Balancing (Stufen je Gruppe, Pleiterisiko) und Anschluss ans Training sind überarbeitet (2026-12-19). Kapitel sind einzeln anwählbar. Die Stufe Oktoberfest ist gebaut (2026-12-20, Abendshow vom Schulfest dorthin verschoben, Sichtung offen); als Nächstes Las Vegas, daneben Kulisse des Oktoberfests ausarbeiten. Stempel und Sperren sind zurückgestellt (siehe „Geplanter Ausbau“ im Abschnitt zur Bude); daneben mit Lernenden erproben.

## Offene Fragen

- **Bezüge der Planspiele zur übrigen Plattform** (Link ins Training oder zum Lernbereich, wann er erscheint): noch nicht entschieden, soll am Ende für alle Planspiele gleich sein. Bis dahin bleiben die Links in Bude und Velotec, wie sie sind; sie hängen je Spiel an einer Funktion (`lernLink`) und lassen sich dort gemeinsam ändern oder entfernen.

1. Wo die Spiele in der Oberfläche liegen (Arcade: Spielhalle im Drei-Punkte-Menü, siehe oben; Planspiele vorläufig auf eigener Seite `/planspiele/` darunter, Aufbau in `planspiele/README.md`) und ob sie in Quoten, XP oder Gutschriften zählen.
2. Wie ein Spiel an Checks gebunden wird (Planspiel: Kapitel mit Checkliste, siehe „Zuschnitt der Planspiele“; Arcade: Stoffauswahl) und wie der Anschluss in die Module aussieht.
3. Gemeinsame Gestaltung des Spielbereichs (eigene Optik, gemeinsame Bausteine für Auswertung und Progression).
4. Speicherung von Spielständen und Progression (ohne Konto im Browser, mit Konto dauerhaft; vgl. Format-Ereignisse in `lernformate.md`).
