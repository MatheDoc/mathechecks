# Auftrag: Abendshow der Bude nach dem Kapitelmuster

Vorbereitet am 2026-12-22, am selben Tag gebaut. Stand und Aufbau: `README.md`. Dieser Text bleibt als Begründung der Entscheidungen stehen.

## Ziel

Das Oktoberfest-Kapitel „Die Abendshow“ als eigenständigen Prototyp in diesem Ordner neu bauen, nach `docs/plattform/spiele-kapitelmuster.md`. `planspiele/bude/` bleibt unverändert.

## Warum dieses Kapitel

- Andere Mathematik als im Preiskampf (Binomialverteilung statt Kostenfunktionen). Trägt das Muster hier, trägt es wohl überall.
- Klare Handlung mit Folgen (Bären bestellen). Heute besteht das Kapitel aus einer einzigen Entscheidung ohne Fragen davor.
- Der Zufall ist der eigentliche Prüfstein: Eine gute Entscheidung kann schlecht ausgehen.

## Zuerst lesen

1. `docs/plattform/spiele-kapitelmuster.md`
2. `docs/prototypen/velotec-preiskampf/`: README, `logik.js`, `index.html` (einmal ansehen, wie es sich spielt)
3. `planspiele/bude/index.html`: Kapitel `abendshow` in `WIESN`, dazu `zielOf`, `simulateShow`, Bühnenrad und Kulisse; `planspiele/bude/README.md` als Landkarte
4. `lernbereiche/stochastik/binomialverteilung/` (Skript, Schreibweisen), Checks 2, 3, 6 und 7 in `_data/checks.json`

## Entwurf (Vorschlag, darf verworfen werden)

**Auswahl:** Was gibt es zu gewinnen? Das bestimmt Felder und Größenordnung.

| Preis | Trefferfelder von 12 | kleinste sichere Menge (90 bis 99 %) |
|---|---|---|
| Riesenbär | 1 | 7 bis 19 (48 bis 132 Drehs) |
| Plüschbär | 2 | 11 bis 25 (48 bis 96 Drehs) |
| Lebkuchenherz | 5 | 24 bis 51 (48 bis 96 Drehs) |

**Leute:** Festwirt, Lieferant, Kellnerin, Moderator, Kassiererin. Fragen aus einem Vorrat, zum Beispiel:
- klein: Wie viele Bären gehen im Schnitt weg? Wie wahrscheinlich sind genau 10? Reichen 12? Was kostet die Bestellung?
- groß: Wie wahrscheinlich bleibt es zwischen 8 und 12? Wie sicher reicht der Vorrat im Lager?

**Entscheidung 1, wie viele nachbestellen?** Der Festwirt verlangt, dass die Bären mit mindestens 95 % reichen. Die Lage wechselt: (A) etwas Restbestand im Lager, (B) der Restbestand reicht schon, richtig ist 0, (C) geliefert wird nur in Kartons.

**Ereignis:** mehr Gäste auf der Bühne (n wächst) oder ein Trefferfeld mehr (p wächst). Dann neue Fragen.

**Entscheidung 2, Wette mit Umschlag (entschieden):** Der Moderator wettet: Gehen mindestens g Bären weg, zahlt er dir den Betrag im Umschlag, sonst zahlst du ihm 100 €. Du nennst zuerst den kleinsten Betrag, zu dem du mitmachst. Die Grenze ist der faire Betrag 100 · (1 − P)/P.

**Nachgerechnete Beispielpartie** (Plüschbär):

| | Wert |
|---|---|
| 60 Drehs, p = 2/12 | μ = 10, σ ≈ 2,89; P(X = 10) ≈ 13,7 %; P(8 ≤ X ≤ 12) ≈ 61,4 % |
| kleinste Menge zu 95 % | 15 (96,6 %); 14 reichen nur zu 93,5 % |
| nach 12 Gästen mehr | μ = 12; 15 reichen nur noch zu 86,5 %, nötig sind 17 |
| Wette „mindestens 12“, 72 Drehs | P ≈ 54,9 %, fairer Betrag ≈ 82 € |
| typische Fehler | mit 60 Drehs gerechnet: ≈ 242 €; „mehr als 12“ gelesen: ≈ 136 € |

Raten hilft kaum: „Erwartungswert plus zwei σ, aufgerundet“ trifft die kleinste Menge nur in 3 von 99 geprüften Fällen genau. Wie oft es für „brauchbar“ reicht, ist noch zu prüfen.

## Darauf kommt es an

- **Die Entscheidung wird gewertet, nicht das Glück.** Die Stufe (sehr gut, brauchbar, daneben) hängt nur an der Wahrscheinlichkeit. Der Lauf zeigt erst den einen Abend, dann viele Abende im Zeitraffer; sonst wirkt eine richtige Entscheidung nach einem Pechabend falsch. (Nach der ersten Sichtung ersetzt, siehe `README.md`, „Wertung und Zufall“.)
- **Stückzahlen sind ganz und klein.** Ein Fenster von 2 % wie im Preiskampf passt nicht. Vorschlag: genau getroffen ist sehr gut, bis zu zwei zu viel ist brauchbar, zu wenig ist daneben.
- **Eingaben in Prozent** brauchen eine klare Rundungsangabe und Toleranz.
- **Werkzeug:** statt des Gleichungslösers ein Binomial-Rechner. Er rechnet, die Grenzen wählt der Spieler. Die Schwelle durch Ausprobieren zu finden, ist hier der richtige Weg.
- **Diagramm:** Histogramm; ablesbar nur grob.
- **Optik** von der Bude übernehmen (Festzelt, Bühnenrad), Aufteilung des Bildschirms aus dem Preiskampf.

## Entschieden (Autor, 2026-12-22)

1. **Entscheidung 2 ist die Wette mit dem Moderator**, mit Umschlag wie oben beschrieben.
2. **Die Show wird nie abgebrochen**, auch wenn die Bären ausgehen (anders als im heutigen Kapitel). Fehlende Bären sieht man im Lauf, die Show geht weiter. Vorschlag für die Folge: Wer leer ausgeht, bekommt einen Gutschein, der mehr kostet als ein Bär.

## Startnachricht für den neuen Chat

> Bau das Bude-Kapitel „Die Abendshow“ als Prototyp nach unserem Kapitelmuster. Alles Nötige steht in `docs/prototypen/bude-abendshow/AUFTRAG.md`. Stell mir zuerst eine Partie vollständig ausformuliert im Chat vor, danach baust du.
