# Alles muss raus (Außenposten, Stufe „Asteroidengürtel“)

Kapitel nach `docs/plattform/spiele-kapitelmuster.md`, Plan in `docs/plattform/aussenposten-kapitelplan.md`, gebaut am 2026-12-25, Sichtung offen. Checks: MPP 05 (Lagerräumung optimieren) und MPP 06 (Lagerräumung Parameter). Läuft auf dem Baustein `../../kapitel-baustein/`, Güter, Matrizenrechner und Bilder kommen aus `../../aussenposten-gemeinsam/`. Im Plan hieß das Kapitel zuerst „Das Abflugfenster“, daher der Schlüssel `abflug`.

## Ablauf

1. Asteroiden wählen (Gaspra, Ida, Vesta). Er bestimmt, wie viele Module es werden.
2. Die Station wird abgebaut, die Tanks fliegen nur leer mit. Aus Erz, Eis und Silikat entstehen vier Modulsorten: $RE\cdot\vec m=\vec r$ hat die Lösungen $\vec m(t)=\vec m_0+t\cdot\vec d$, $t$ ist die Zahl der Dockmodule. Fünf Fragen, dann **Entscheidung 1**: Welches Bauprogramm leert die Tanks und bringt den höchsten Deckungsbeitrag? Der Lauf ist ein Probelauf im Leitstand, gebaut wird erst danach.
3. **Ereignis:** Die Kolonie Ceres nimmt die ganze Ladung, stellt aber eine Bedingung. Drei Fragen, dann **Entscheidung 2**: zusagen (vier Zahlen) oder absagen. Lager und $\vec m(t)$ bleiben dieselben.
4. Bilanz.

9 Fälle je Asteroid. Beim Neustart wird der letzte Fall nicht wiederholt.

| | Möglichkeiten |
|---|---|
| `dock` | `ja` (doppelt so häufig): so viele Dockmodule wie möglich, `nein`: keins, `muss`: so wenige wie möglich, aber ohne wäre eine Menge negativ |
| `wunsch` | `erfuellbar` (dreimal so häufig), `negativ`: Es wäre eine negative Menge nötig, `bruch`: Es kämen keine ganzen Module heraus |

Die Bedingung ist ein Mengenverhältnis, eine Gesamtzahl oder ein Betrag für die Baukosten, unabhängig vom Fall. Der Händler in Frage 7 stellt eine Bedingung anderer Art, die immer erfüllbar ist.

## Wertung

| | sehr gut | brauchbar | daneben |
|---|---|---|---|
| Bauprogramm | Tanks leer, höchster Deckungsbeitrag | Tanks leer, höchstens halb so viel verschenkt wie beim schlechtesten Programm mit leeren Tanks | Tanks nicht leer, nicht baubar oder schlechter |
| Kolonie | richtiges Programm oder zu Recht abgesagt | gibt es nicht: Die Bedingung stimmt oder nicht | alles andere |

- Fünf kleine und drei große Fragen, höchstens 750 Punkte, schlechtester Durchgang −550.
- Raten, Punkte im Mittel über alle Fälle (von 100): nur das wertvollste Modul 0, gleich viele von jeder Sorte 0. Wer die Tanks leert, ohne den Ertrag zu vergleichen: möglichst viele oder möglichst wenige Dockmodule je 50, nach dem Wert je Stück 37. Immer absagen 40. Wer richtig rechnet, aber gebrochene Zahlen rundet, kommt bei der Kolonie auf 60, wer negative Mengen übersieht, auf 80.

## Besonderheiten

- **Das Dockmodul täuscht:** Lohnt es sich nicht, bringt es trotzdem meist je Stück am meisten. Lohnt es sich, dann oft nicht. Es zählt, was dafür an anderen Modulen wegfällt.
- **Grenzen von $t$** sind oft krumm, dann muss in die richtige Richtung gerundet werden.
- **Matrizenrechner:** neu ist das Gleichungssystem (`LGS`). Er schreibt `x₁ = 31 − x₄` und `x₄ beliebig`, zu negativen oder gebrochenen Mengen sagt er nichts. Deckungsbeitrag `d` und Baukosten `k` liegen als Zeilen bereit, dazu gibt es eine leere 4er-Spalte.
- **Absagen** ist ein eigener Knopf in `aktionen`. Er trägt das Programm `ABSAGE` (viermal −1) ein und schickt es wie jede Entscheidung ab. Am Baustein war dafür nichts zu ändern.
- **Kein Ausfall des Rechners:** Die großen Fragen brauchen das Gleichungssystem.

## Dateien und Prüfen

- `logik.js`: Zahlenziehung, Fragen, Wertung, Berichte, ohne Oberfläche. `index.html`: Lage, Läufe, Entscheidungen.
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json` prüft 2 160 Partien (alle Programme mit leeren Tanks, daraus das beste und die passenden) und schreibt die Werte heraus.
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet sie unabhängig nach und liest dabei die Fragen aus dem Text, dazu jede Formel in Rechenwegen und Berichten. Dauert etwa eine halbe Minute.
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/aussenposten-1/abflug`.

Einzelne Stelle: `?seed=5&wahl=ida&dock=muss&wunsch=bruch#schritt=5`. Schritt 0 bis 12: 5 ist das Bauprogramm, 6 der Probelauf, 7 das Ereignis mit der Frage danach, 10 die Zusage, 11 der Abflug, 12 die Bilanz.
