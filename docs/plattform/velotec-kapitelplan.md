# Kapitelplan Velotec (Umbau auf das Kapitelmuster)

Stand 2026-12-23, im Gespräch mit dem Autor entwickelt. Galt für den Umbau von `planspiele/velotec/` (neun Kapitel, 26 Quartale); seit 2026-12-26 sind alle neun Kapitel in `planspiele/velotec-1/` und `planspiele/velotec-2/` gebaut und das alte Spiel ist ersetzt (Code in der Git-Historie, Commit `ed3a3922`). Regeln der Kapitel: `spiele-kapitelmuster.md`. Der Autor versteht seine Bemerkungen als Hinweise, nicht als endgültige Festlegungen: Wer beim Bauen etwas Besseres findet, schlägt es vor.

OF = `analysis__ganzrationale-oekonomische-funktionen__NN`, EK = `analysis__ertragsgesetzliche-kostenfunktionen__NN`, PLZ = `analysis__produktlebenszyklus__NN`, MGG/MGV = `analysis__marktgleichgewicht-grundlagen__NN` bzw. `-vertiefung__NN`.

## Zwei Planspiele, neun Kapitel, je zwei Entscheidungen

| Spiel | Stufe | Kapitel | Entscheidung 1 | Ereignis → Entscheidung 2 | Checks |
|---|---|---|---|---|---|
| **1** (ohne Integralrechnung) | Werkstatt | Lehrjahr (im Spiel) | Stückzahl aus Erlös- und Kostenkurve ablesen | neuer Marktpreis, Blatt mit Grenzerlös und Grenzkosten (neue beste Stückzahl), dann Blatt mit Grenz- und Stückkosten → ein Kunde zahlt einen Sonderpreis: wie viele zusätzlich zum festen Auftrag, oder keinen? | OF 02, 03; EK 03 |
| | | Preiskampf (im Spiel) | Stückzahl oder Stillstand | Miete oder Material teurer → Mindestpreis vor dem Umschlag | OF 04; EK 04 |
| | Betrieb | Das Patent (im Spiel) | Preis setzen | Miete, Material oder Nachfrage ändert sich → neuer Preis, oder bleibt er? | OF 01, 04, 05 |
| | | Eigenbau (im Spiel) | Bis zu welchem Aluminiumpreis selbst fertigen? Lauf über zwölf Wochen | ein Konkurrent unterbietet → wie weit modernisieren, oder gar nicht? | OF 06; EK 06 |
| **2** (mit Integralrechnung ab Kapitel 2) | Fabrik | Der Hype (im Spiel) | Sonderschicht terminieren, nur mit dem Graphen von $a'$ | Terme liegen vor → Kapazität der Linie | PLZ 01, 02, 03 |
| | | Die letzte Auflage (im Spiel) | Kupplungen für die ersten Monate, am Graphen geschätzt | Zulieferer steigt aus → Schlussauflage berechnen | PLZ 04, 05 |
| | Konzern | Die Preisfrage (im Spiel) | Katalogpreis setzen | Preisdeckel → Importmenge; liegt er über dem Gleichgewichtspreis, ist 0 richtig | MGG 03; MGV 01, 02 |
| | | Sonderedition (im Spiel) | Pauschale für die Händler (Konsumentenrente) | neues Modell → Edition auflegen, und zu welchem Preis? | MGV 03, 04, 05 |
| | | Rohstoffpoker (im Spiel) | Kunststoffpreis per Sammeleinkauf senken, oder reicht der heutige? | neuer Kunststoffpreis angekündigt → Mindestpreis für einen Jahresvertrag, dann Umschlag | MGV 06 |

Gewinnmaximale Menge: abgelesen im Lehrjahr, berechnet im Preiskampf. Gewinnmaximaler Preis: beide Entscheidungen im Patent. Beides hält der Autor für unverzichtbar.

## Gegenüber dem alten Spiel

- **Polypol entfällt:** steckt in Entscheidung 1 des Preiskampfs. Die Gewinnschwelle wandert als große Frage ins Patent.
- **Lehrjahr, Quartal 3 entfällt:** nahm den Preiskampf vorweg. Die Preisuntergrenzen bleiben Ablesefragen.
- **Kampagne** geht als Ereignis „Nachfrage“ im Patent auf, **Zusatzschicht** entfällt (gleiche Idee wie „selbst fertigen“).
- **Drei Regionen** wird zur Schätzfrage der Sonderedition bei ausgefallenem Rechner (MGV 03).
- **Limit im alten Kapitel Kunststoff** entfällt, diese Entscheidungsform gehört nur noch in „Eigenbau“. Der Umschlag kommt nur im Preiskampf und im Rohstoffpoker vor.
- **Titel** (Autor, 2026-12-23): Sie deuten eine Situation an und nennen nicht bloß Stoff oder Thema. Deshalb Eigenbau statt Aluminium, Der Hype (Autor, 2026-12-25; Kennung und Ordner heißen weiter `ansturm`) statt Markteinführung, Die Preisfrage statt Der Marktpreis, Rohstoffpoker statt Kunststoff.
- **Ohne Kapitel** bleiben EK 01, 02, 05 (Verlauf prüfen, Funktion aufstellen): als Spielzug schwach.

## Festlegungen

- **Zwei unabhängige Spiele in derselben Firma.** Ein ganz anderes Setting für Lebenszyklus und Marktgleichgewicht wurde erwogen, bringt aber wohl keinen Mehrwert; Helme sind schon das Leitszenario im Skript. Spiel 2 setzt kein Wissen aus Spiel 1 voraus: zwei Sätze stellen die Firma vor, Kette, Punktestand, Farben und Kulissen sind eigene.
- **Stufen erzählen das Wachstum der Firma:** Werkstatt, Betrieb, Fabrik, Konzern.
- **Schlösser** (Autor): durchgehende Kette je Spiel. Das nächste Kapitel öffnet, wenn das vorige abgeschlossen ist, die nächste Stufe nach dem letzten Kapitel der vorigen. Abgeschlossen heißt: Bilanz erreicht, egal mit wie vielen Punkten. Wegen Tipp und Beratung bleibt niemand hängen.
- **€ und Stück** statt GE und ME; bei Helmen vorgeschlagen Tausend Stück, sonst werden die Exponenten unhandlich.
- **Auswahl am Anfang:** Stufe Werkstatt die drei Anhänger des Preiskampfs, Konzern Stadt-, Kinder- und Rennradhelm. Betrieb: Haubentaucher, Siebenschläfer und Barista, also auch im Eigenbau (`BETRIEB` in `velotec-gemeinsam/kosten.js`). Fabrik: Falter, Pinguin und Sonnenkönig in beiden Kapiteln (`MODELLE` in `velotec-2/zyklus.js`, Autor, 2026-12-25). Regel: `spiele-kapitelmuster.md`, „Auswahl im Szenario“.

## e-Funktionen (Spiel 2)

Sie sollen vorkommen (Autor). Ein Integralwerkzeug und ein numerischer Gleichungslöser werden voraussichtlich nicht gebraucht:

| Gesucht | Weg |
|---|---|
| Funktionswert | mit dem Zeiger am Graphen ablesen oder einsetzen |
| Extrem- und Wendepunkte | Ableitung ist gegeben, Satz vom Nullprodukt, Polynomrechner für die Klammer |
| Absatz, Renten | Stammfunktion ist gegeben, Grenzen einsetzen |
| Marktgleichgewicht | ablesen, oder beide Funktionen mit demselben Exponenten ($e^{-kx}$ zusammenfassen, dann $\ln$) |

- **Sonderedition, Entscheidung 2:** Preis-Nachfrage-Funktion immer quadratisch (Autor). Mit $e$-Funktion bliebe nach dem Ableiten von $x\cdot(p_N(x)-p_G)$ eine Konstante neben dem $e$-Term stehen, das Nullprodukt hilft dann nicht. Bei der Pauschale (Entscheidung 1, anderer Markt) darf sie vorkommen.
- Der Polynomrechner bis Grad 3 steht in `planspiele/velotec-gemeinsam/` (`rechner` in `werkzeug.js`). Der Taschenrechner im Baustein (`Kern.rechne`) kennt $e$ und $\ln$ seit 2026-12-25. Diagramm über der Zeit, Rechner mit t und der Produktlebenszyklus mit seinen Ableitungen stehen in `planspiele/velotec-2/` (`zeitbild.js`, `zyklus.js`).

## Reihenfolge

1. **Das Patent**: als Prototyp gebaut am 2026-12-23 (`planspiele/velotec-1/patent/`), vom Autor gesichtet. Gemeinsame Teile mit dem Preiskampf liegen in `planspiele/velotec-gemeinsam/`.
2. Umzug nach `planspiele/` mit Spielrahmen und Anbindung an `kasse.js`: gebaut am 2026-12-23 mit Preiskampf und Patent (`planspiele/velotec-1/`), vom Autor gesichtet.
3. Grafik: gebaut am 2026-12-23 (Stil „Abendlicht“, `planspiele/velotec-1/README.md`), Sichtung offen. Für Spiel 2 wünschte sich der Autor etwas Spektakuläreres, an dem man das Wachstum der Firma sieht: Startseite, Kulissen, Helme und Kartenbilder gebaut am 2026-12-23 (Stil „Blaue Stunde“, `planspiele/velotec-2/README.md`), vom Autor am selben Tag gesichtet: „sieht ganz ordentlich aus“.
4. Lehrjahr: gebaut am 2026-12-23 (`planspiele/velotec-1/lehrjahr/`), gesichtet und überarbeitet am 2026-12-24 (Blatt mit Grenzerlös und Grenzkosten ergänzt, das beim Neubau gefehlt hatte). Eigenbau: gebaut am 2026-12-24 (`planspiele/velotec-1/eigenbau/`), gesichtet und überarbeitet am 2026-12-25. Damit ist Spiel 1 vollständig.
5. Spiel 2: Der Hype gebaut am 2026-12-25 (`planspiele/velotec-2/ansturm/`), Konzept vom Autor freigegeben, Sichtung offen. Die letzte Auflage gebaut am 2026-12-26 (`planspiele/velotec-2/auflage/`), Sichtung offen. Die Preisfrage gebaut am selben Tag (`planspiele/velotec-2/preisfrage/`), Sichtung offen. Sonderedition gebaut am selben Tag (`planspiele/velotec-2/sonderedition/`), Sichtung offen. Rohstoffpoker gebaut am selben Tag (`planspiele/velotec-2/rohstoffpoker/`), Sichtung offen. Damit ist Spiel 2 vollständig.

## Offen

- Name von Spiel 1: auf der Website steht vorläufig „Velotec: Gründerjahre“. Spiel 2 heißt „Velotec: Global Player“ (Autor, 2026-12-23). Keine Nummern, damit niemand glaubt, erst Teil 1 spielen zu müssen.
- Falls gekürzt werden soll: zuerst Rohstoffpoker (dann fehlt MGV 06).
