# Abgleich der fünf Pläne (Deadstock)

Stand 2026-12-26. Gilt vor den einzelnen Plänen, wo sie einander widersprechen. Alle fünf Beispielpartien hat der Autor bestätigt, ihre Hauptzahlen sind hier noch einmal in Python nachgerechnet.

## Überblick

| Kapitel | Fragen (davon groß) | Höchstens | Werkzeug | Fälle |
|---|---|---|---|---|
| Acht von acht | 8 (2) | 700 | Verlaufsbild | 6 |
| Nasse Kartons | 8 (2) | 700 | Lagerfilter, Venn-Blatt | 6 |
| Verschollen im Zoll | 8 (3) | 750 | strenges Baumblatt | 4 |
| Zurück an Absender | 9 (3) | 800 | strenges Baumblatt | 8 |
| Der Scanner piept (gebaut) | 9 (3) | 800 | Baum und Tafel | 4 |
| Die krumme Naht | 9 (3) | 800 | Tafel, dann Baum | 4 |

Die Schwierigkeit steigt, jedes Kapitel hat einen eigenen Kern, kein Check fehlt oder kommt doppelt vor.

## Festgelegt

1. **Strenges Baumblatt, nur einmal bauen.** Die Pläne widersprachen sich: Der Zoll meldet, wenn ein Pfadende nicht zu seinen Ästen passt, der Absender nicht. Es gilt die Fassung des Zolls (Meldung erst, wenn Äste und Pfadende eingetragen sind), wie im Scanner: Widersprüche melden, nie den Ansatz bewerten. Terme wie `0,7*0,2` sind in jedem Feld erlaubt. Ein kleiner Pfeil am Feld setzt den Wert dort ein, wo zuletzt geschrieben wurde, in ein anderes Feld oder in den Taschenrechner.
2. **Formen als Angabe des Kapitels:** Beschriftungen, Hinweiszeile, streng oder ergänzend, Äste, die früher enden, dritte Stufe, mehrere Blätter mit getrennten Einträgen, umschaltbares zweites Merkmal (Naht, Übergröße, Senkel). Der Scanner sieht danach unverändert aus.
3. **Preise im Online-Shop** in beiden Kapiteln: Nova Lite 50, 55, 60 €; Wave Pro 110, 120, 130 €; Onyx High 280, 300, 320 € beim Absender. Der Zoll behält seine größeren Bereiche, sie enthalten diese Werte und sind geprüft.
4. **Schlüssel der Sneaker:** `block`, `runner`, `retro`; `novalite`, `wavepro`, `onyxhigh`. Danach unveränderlich.
5. **Personen:** Die Fahrerin im Zoll und die Fahrerin des Paketdienstes sind zwei Personen. Im Absender kommt ein Paketbote, damit niemand sie verwechselt. Shop-Managerin und Buchhalter sind in beiden Kapiteln dieselben.
6. **Kulisse Flohmarkt:** Oberdeck eines Parkhauses. Die Startseite zieht nach: Betonbrüstung und Fahrbahnmarkierung, Graffiti, Ghettoblaster und Skateboard bleiben. Das Kartenbild von „Acht von acht“ zeigt nicht mehr acht grüne Haken, weil die acht Paare auch alle gefälscht sein können.
7. **Falsche Ratgeber:** Vor Entscheidung 1 rät in jedem Kapitel jemand falsch. Damit das keine Regel wird, stimmt der Rat in „Die krumme Naht“ manchmal. So bleibt es.

8. **Zwei Trainer:** In „Nasse Kartons“ trainiert er Fußball (`trainer`), in „Die krumme Naht“ Basketball. Dort heißt der Schlüssel deshalb `liga`, und die Figur sieht anders aus.

## Vom Autor entschieden (2026-12-26)

- **Nasse Kartons, Frage 3:** eine Nachbarin, die eine Verlosung macht, statt der Losbude. Die Losbude erinnert an die Bude, der Satz bleibt gleich.
- **Nasse Kartons, Entscheidung 2:** Die Schuhmacherin aus „Acht von acht“ übernimmt die Reparaturen, der Aufbereiter entfällt. Eine Figur weniger, und man kennt sie schon.

## Stand

Grundlage gebaut am 2026-12-26 (Schritt 1). Wie man Blatt, Farben, Kulissen und Kacheln einbindet, steht in `planspiele/deadstock-1/README.md` und `planspiele/kapitel-baustein/README.md`. Wo ein Plan `F`, `A` als fest im Blatt beschreibt oder die Sneaker als offen nennt, ist das erledigt.

Alle sechs Kapitel sind gebaut und zusammengeführt. Der Autor hat sie (außer dem gesichteten Scanner) ohne Einzelsichtung freigegeben, kleinere Mängel dürfen auf der Website auffallen und werden dann behoben. Das alte Spiel ist seit 2026-12-26 durch das neue ersetzt, `planspiele/deadstock/` leitet nur noch um.

## Bauen

1. **Grundlage** (eine Sitzung, vor allem anderen): `blatt.js` nach Punkt 1 und 2 samt Prüfung, Scanner danach vollständig prüfen; `ware.js` mit den sechs neuen Sneakern; Zeichnungen und Farben je Stufe in eigenen Dateien (`bilder-flohmarkt.js`, `bilder-shop.js`), damit die Stränge nicht dieselbe Datei ändern; Paare antippen in `kapitel-baustein/kapitel.js`, danach alle Kapitel aller Spiele prüfen.
2. **Drei Stränge gleichzeitig**, je Stufe einer: Acht von acht, danach Nasse Kartons; Verschollen im Zoll, danach Zurück an Absender; Die krumme Naht. Das zweite Kapitel einer Stufe beginnt nach der Sichtung des ersten.
3. `plan.js`, Startseite, `planspiele/index.html` und die gemeinsamen READMEs ändert nur die Sitzung, die zusammenführt.
4. **Bei jeder Sichtung zeigen:** die Texte unter „Vom Autor noch nicht gesehen“ des jeweiligen Plans.
5. Danach ersetzt das neue Spiel das alte.
