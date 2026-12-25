# Kapitel: Die Abendshow (Die Bude, Stufe Oktoberfest)

Wie viele Preise bestellst du nach, und ab welchem Betrag nimmst du die Wette an? Am 2026-12-25 aus dem Prototyp `docs/prototypen/bude-abendshow/` ins Spiel umgezogen. Szenario, Fragen, Zahlenziehung und Wertung sind unverändert (der Autor hält sie für „sehr gut“); alle geprüften Partien liefern dieselben Werte wie im Prototyp. Regeln: `docs/plattform/spiele-kapitelmuster.md`, Hintergrund der Entscheidungen: `AUFTRAG.md` beim Prototyp.

Neu gegenüber dem Prototyp: Punkte und Freischaltung kommen aus dem Spiel, die Startseite knüpft an das Schulfest an, die Lichterketten hängen nur noch über der Auswahl. Ein Ergebnis des Binomial-Rechners landet beim Anklicken im Antwortfeld (bei Prozentfragen gleich in Prozent) statt im Rechner selbst.

## Ablauf

1. Hauptpreis wählen: Riesenbär (1 von 12 Feldern), Plüschbär (2), Lebkuchenherz (5). Jede Partie zieht Zahlen und Lage neu.
2. Freitag: fünf Fragen, dann **Entscheidung 1**: Wie viele werden nachbestellt? Verlangt ist, dass der Vorrat mit mindestens 90, 95 oder 99 % reicht.
3. Samstag: mehr Gäste oder ein Gewinnfeld mehr, drei Fragen, dann **Entscheidung 2**: Ab welchem Betrag machst du bei der Wette mit, bevor der Umschlag aufgeht?
4. Bilanz.

Zwölf Fälle je Preis: Lage A (etwas Restbestand), B (der Vorrat reicht, richtig ist 0), C (Lieferung nur in Kartons), dazu Ereignis und Umschlag (über oder unter dem fairen Betrag). Beim Neustart wird der letzte Fall nicht wiederholt.

## Wertung und Zufall

Gewertet wird nur die Entscheidung, nie der Abend.

| | sehr gut | brauchbar | daneben |
|---|---|---|---|
| Bestellung | genau die kleinste sichere Menge | bis zu zwei Stück bzw. ein Karton zu viel | zu wenig oder mehr zu viel |
| Wette | höchstens 3 € (bei hohen Beträgen 3 %) neben dem fairen Betrag | richtig mitgemacht oder abgelehnt | falsch mitgemacht oder abgelehnt |

- Jeder Lauf zeigt nur den einen Abend. Daneben steht die bekannte Verteilung, eine Markierung wandert mit den Gewinnen mit („bisher: 4“). Nach der Show färben sich die Säulen grün und rot: So wahrscheinlich reicht das Regal bzw. gewinnt die Wette. Jeder Dreh wird ausgelost, nichts wird geschönt. Der Bericht sagt, ob Glück oder Pech im Spiel war.
- Bis zur ersten Sichtung des Prototyps (2026-12-22) folgte auf jeden Abend „derselbe Abend 10 000-mal“. Der Sprung wirkte unvermittelt und ist entfallen.
- Der Bericht hat drei Spalten: deine Entscheidung, der Abend, die Mathematik. Die Tabelle vergleicht die Möglichkeiten im Szenario (eine Menge weniger, die richtige, die eigene; bei der Wette beide Ausgänge).
- Läufe dauern fest 6 und 8 Sekunden, ohne „Überspringen“.
- Auf lange Sicht zählt nur bei der Wette. Dort steht das Ergebnis für 100 solche Wetten, mit gerundeten Anzahlen zum Nachrechnen. Die Ziehung verlangt mindestens 200 € Abstand von null.
- Raten: Die Faustregel „Erwartungswert plus zwei σ, aufgerundet“ bringt bei der Bestellung im Mittel 49 von 100 Punkten, meist „brauchbar“. In Lage C schließt die Ziehung aus, dass sie genau trifft. Pauschale Wettbeträge bringen 25 bis 28.
- Gehen die Bären aus, läuft die Show weiter. Wer leer ausgeht, bekommt einen Gutschein, der mehr kostet als ein Bär.

## Besonderheiten der Oberfläche

- In der Mitte spricht immer nur eine Person: Vor der Bestellung meldet sich erst der Lieferant („Verstanden“), danach fragt der Festwirt. In Lage C steht die Kartongröße links in den Unterlagen.
- Rechts steht bis zur Lösung der ersten Frage eines Tages das Rad, danach das Histogramm. Sonst ließe sich der Durchschnitt am höchsten Balken ablesen. Am Samstag steht das Rad danach klein bei der Lage, damit die heutigen Gewinnfelder sichtbar bleiben. Beim Überfahren nennt das Histogramm die Einzelwahrscheinlichkeit, außer solange genau danach gefragt ist.
- Der Binomial-Rechner braucht n, p und beide Grenzen. Er behält am Samstag die Eingaben von Freitag: Wer n oder p nicht anpasst, rechnet mit den alten Zahlen.
- Je Partie ist der Binomial-Rechner bei einer großen Frage außer Betrieb, dann hilft nur das Diagramm (`ausfall` in `logik.js`). Der Taschenrechner bleibt nutzbar.
  - Ansage des Moderators, Einzelwahrscheinlichkeiten: höchstens sechs Säulen ablesen und addieren.
  - Ansage des Moderators, kumulierte Wahrscheinlichkeiten: zwei Säulen ablesen und abziehen.
  - Neuer Bedarf am Samstag, kumulierte Wahrscheinlichkeiten: die erste Säule finden, die das Sicherheitsniveau erreicht.
  - Bei der Ansage beträgt die Toleranz dann 0,85 statt 0,6 Prozentpunkte, weil abgelesene Werte gerundet sind.
- Eingaben in Prozent: ganze Prozent genügen (Toleranz 0,6). Wer 0,137 statt 13,7 einträgt, bekommt einen Hinweis, das zählt nicht als Fehlversuch.
- Ein falscher Versuch klappt den Tipp auf, wie im Preiskampf. Danach gibt es die halbe Punktzahl.
- Hilfen heißen hier „Am Stammtisch nachfragen“ und „Statistikerin beauftragen“.

## Dateien und Prüfen

- `logik.js`: Zahlenziehung, Fragen, Wertung, Berichte, ohne Oberfläche. `index.html`: Lage, Läufe, Entscheidungen.
- Aus `../../bude-gemeinsam/`: Verteilung und Preise (`binomial.js`), Binomial-Rechner und Säulendiagramm (`werkzeug.js`), Bühnenrad, Preise, Kulisse und Personen (`bilder.js`), Farben (`oktoberfest.css`).
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 2 160 Partien und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig mit Brüchen nach.
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/bude-1/abendshow`.

Zum Ansehen einzelner Stellen: `?seed=7&wahl=pluesch&lage=A&ereignis=gaeste&umschlag=ueber#schritt=5`. Auswahl `riese`, `pluesch`, `herz`; Lage A, B, C; Ereignis `gaeste`, `feld`; Umschlag `ueber`, `unter`; Schritt 0 bis 12. `?ausfall=ansage-einzeln` (oder `ansage-summe`, `neuk-summe`) legt den Rechnerausfall fest; die Ansage ist Schritt 3, der neue Bedarf Schritt 9. `?fast` lässt die Animation weg, `&falsch` kauft davor alles und entscheidet schlecht.
