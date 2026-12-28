# Erklärvideos (Pilot)

Kurzvideos im Hochformat (YouTube Shorts, TikTok), eines pro Check, erzeugt mit [Manim](https://www.manim.community/) und `manim-voiceover`.

Stand: Pilot. Szenen liegen unter `checks/`; veröffentlicht sind die Checks mit Feld `video` in `_data/checks.json`. Der Ordner ist von Jekyll ausgeschlossen; die fertigen Videos liegen auf YouTube und erscheinen auf der Website im Modul „Video“ (siehe „Einbindung in die Website“). Arbeitsauftrag für die KI: Skill `video-erstellen` (`.claude/skills/video-erstellen/SKILL.md`).

## Vorlagen

Neue Szenen entstehen aus der Vorlage, die dem Check am nächsten kommt (alle unter `checks/`):

| Art des Checks | Vorlage |
|---|---|
| Rechenverfahren in Schritten, tragender Graph | `analysis/differentialrechnung-ganzrationaler-funktionen/07-extremstellen-bestimmen.py` |
| Algorithmus an einer Matrix | `lineare-algebra/lineare-gleichungssysteme/02-lgs-loesen-3x3.py` |
| Gauß-Jordan an (A \| E), Inverse ablesen, Probe Zeile mal Spalte | `lineare-algebra/matrizenrechnung/05-inverse-3x3.py` |
| Matrizen multiplizieren: Zeile und Spalte färben, Faktoren wandern in die Rechnung | `lineare-algebra/matrizenrechnung/03-matrizenmultiplikation.py` |
| Zwei Darstellungen ineinander übertragen: Pfeil und Matrixeintrag gemeinsam hervorheben, Werte wandern (`Verflechtungsdiagramm`) | `lineare-algebra/mehrstufige-produktionsprozesse/01-verflechtungsdiagramm-matrizen.py` |
| Kennzahlen einer Matrix ablesen und vergleichen, Fälle durch Ändern einer Zeile | `lineare-algebra/lineare-gleichungssysteme/04-lgs-rangkriterium.py` |
| Kennzahlen aus gegebenen Vektoren und Matrizen: Formel wählen, Ergebnis vom Taschenrechner; das Gegebene bleibt auf der Bühne | `lineare-algebra/mehrstufige-produktionsprozesse/04-ekg-kennzahlen.py` |
| Vektor mit Parameter: Bedingungen oder Vorgaben werden zu (Un-)Gleichungen in t, Komponenten wandern in die Rechnung | `lineare-algebra/mehrstufige-produktionsprozesse/05-lagerraeumung-optimierung.py` |
| Textverständnis, viele Fallarten, Bild begleitet nur | `stochastik/binomialverteilung/03-bereichswahrscheinlichkeiten-berechnung.py` |
| Diagramm lesen ohne Ablauf, nach den Teilaufgaben des Trainings | `stochastik/bedingte-wahrscheinlichkeiten/03-baumdiagramm-folgern-mit-unabh.py` |
| Diagramm mit Lücken vervollständigen, Werte wandern aus der Rechnung ins Feld | `stochastik/bedingte-wahrscheinlichkeiten/02-baumdiagramm-erstellen-mit-unabh.py` |
| Vier-Felder-Tafel: vervollständigen (`VierFelderTafel` mit Lücken) oder lesen (Teil innen, Ganzes am Rand) | `stochastik/bedingte-wahrscheinlichkeiten/04-vierfelder-erstellen.py`, `05-vierfelder-folgern.py` |
| Sachtext → Tafel: Angaben nacheinander einordnen (Anteil aller oder einer Gruppe), Behauptung prüfen | `stochastik/bedingte-wahrscheinlichkeiten/06-sachtext-zwei-merkmale.py` |
| Sachtext → Baum beliebiger Form: Angaben einordnen (Ast, Pfadende, Summe), vervollständigen, auswerten (`BaumAllgemein`) | `stochastik/mehrstufige-zufallsexperimente/05-baumdiagramm-komplex.py` |
| Symbole in Worte übersetzen, Wahrscheinlichkeit als Teil durch Ganzes (Punktefeld mit Ereigniskästen) | `stochastik/bedingte-wahrscheinlichkeiten/01-interpretationen-mit-bedingt.py` |
| Graph im Sachzusammenhang lesen (Kennzahl ↔ Merkmal, jede Kennzahl eine Farbe) | `analysis/produktlebenszyklus/01-kennzahlen-graphisch-umsatz.py` |
| Sachaufgabe: Größen im Text erkennen und in eine Formel einsetzen (Orange nur für die gesuchte Größe, Zeitstrahl) | `finanzmathematik/zinseszinsrechnung/02-zinseszins-sachaufgaben.py` |
| Bereiche einer Verteilung im Histogramm, Tabelle bleibt oben stehen (Hypothesentest) | `stochastik/hypothesentests/01-hypothesenergebnis.py` |
| Werte im Histogramm ablesen, Balken addieren oder subtrahieren (Hilfslinien, `ablesen`) | `stochastik/binomialverteilung/05-histogramme-kumuliert.py` |
| Größe durch Probieren bestimmen, Übergang in einer Wertetabelle auf der Bühne | `stochastik/binomialverteilung/06-npk.py` |
| Formel umformen: wo die Unbekannte steht, entscheidet über das Werkzeug (Formel bleibt groß auf der Bühne) | `finanzmathematik/zinseszinsrechnung/01-zinseszinsformel-umformen.py` |
| Zwei Abschnitte über einen Zwischenwert verbinden, vorwärts oder rückwärts rechnen (`Phasenstrahl`) | `finanzmathematik/zinseszinsrechnung/03-zinssatzwechsel.py` |
| Angebote mit Zahlungen zu verschiedenen Zeitpunkten vergleichen (`Zahlungsplan`) | `finanzmathematik/zinseszinsrechnung/04-kapitalvergleich-einmalzahlungen.py` |
| Tabelle Zeile für Zeile füllen, Werte wandern aus der Rechnung in die Zellen (`Tilgungsplan`) | `finanzmathematik/tilgungsrechnung/01-tilgungsplan-aufstellen.py` |
| Lückenhafte Tabelle vorwärts und rückwärts vervollständigen, je Bild höchstens drei Zeilen | `finanzmathematik/tilgungsrechnung/05-tilgungsplan-vervollstaendigen.py` |
| Sachaufgabe mit regelmäßigen Zahlungen: Zahlungsweise, Bewertungszeitpunkt und gesuchte Größe am Strahl (`Rentenstrahl`) | `finanzmathematik/rentenrechnung/03-rente-sachaufgaben.py` |
| Ereignisse und Wahrscheinlichkeiten an Flächen zeigen: Teilflächen benennen und zusammensetzen (`Venn`) | `stochastik/zufallsexperimente-und-wahrscheinlichkeiten/06-venn-ohne-bedingt.py` |
| Wertetabelle und Gleichung ineinander überführen: Lücken füllen, Änderung je Schritt als Bogen (`Wertetabelle`) | `analysis/lineare-funktionen/04-wertetabelle-gleichung.py` |
| Gerade am Gitter ablesen: Achsenabschnitt und Steigungsdreieck (`steigungsdreieck`, `achsen(..., gitter=True)`) | `analysis/lineare-funktionen/03-graph-zu-gleichung.py` |
| Regression: Punkte, Abweichungen vom Graphen, Summe der Quadrate; Rechnung in einer Tabelle oder über Ableitungen und ein LGS (`abweichungen`, `zeilennamen`) | `analysis/regression/01-lineare-regression-formeln.py`, `02-regression-lgs.py` |
| Fläche unter dem Graphen deuten und mit Rechtecken abschätzen (Monatsbalken werden zur Fläche, Rechteck gleicher Fläche, Kästchenwert bei anderer Einteilung der Zeitachse) | `analysis/produktlebenszyklus/04-gesamtabsatz-graphisch.py` |

## Aufbau

```text
videos/
  render.py                 einziger Einstieg zum Rendern
  aufnahme.py, aufnahme.html  eigene Stimme einsprechen (lokale Seite im Browser)
  requirements.txt
  mcvideo/                  gemeinsame Bibliothek
    theme.py                Farben, Schrift, Bildaufteilung, Auflösung
    szene.py                Basisszene MCSzene: Logo, Bereiche, Ton, Schlussbild, Randprüfung
    bausteine.py            Frage, Schritt, Kurzfassung, Aufzählung, Legende, Tabelle, Bruch, Tangente, Zahlenstrahl, Versuche, Histogramm, Zeitstrahl, Phasenstrahl, Zahlungsplan, Rentenstrahl, Tilgungsplan, ErweiterteMatrix, Matrix, Verflechtungsdiagramm, Baumdiagramm, BaumAllgemein, VierFelderTafel, Verteilungstabelle, Wertetabelle, Steigungsdreieck, Punktefeld, Venn, Betrag, Dezimalzahl, …
    stimme.py               Sprachdienst: eigene Aufnahmen, sonst Entwurfsstimme
    fonts/                  Inter (SIL Open Font License)
  checks/<gebiet>/<lernbereich>/<NN>-<sammlung>.py   Szene eines Checks
  aufnahmen/<gebiet>/<lernbereich>/<NN>-<sammlung>/   eigene Sprachaufnahmen je Sprechabschnitt (MP3, im Repo)
  media/                    Zwischenstände, Tonzwischenspeicher, Prüfbögen (gitignored)
    videos/<gebiet>/<lernbereich>/<NN>-<sammlung>/<qualität>/  gerenderte Entwürfe und Finalfassungen vor dem Kopieren nach ausgabe/
  ausgabe/<gebiet>/<lernbereich>/<NN> <Schlagwort> <Lernbereichsname>.mp4  fertige Videos (gitignored)
```

Die Szene heißt `<NN>-<sammlung>.py` nach der Aufgabensammlung des Checks (Feld `Sammlung` in `_data/checks.json`). Sie ist die Quelle des Videos, zusammen mit den eigenen Sprachaufnahmen, sobald es sie gibt. Aus dem Pfad ergibt sich die `check_id`; `render.py` bricht ab, wenn es sie in `_data/checks.json` nicht gibt.

## Einrichten

```powershell
python -m venv videos\.venv
videos\.venv\Scripts\python -m pip install -r videos\requirements.txt
```

Zusätzlich nötig: LaTeX (MiKTeX) für die Formeln und eine Internetverbindung für die Entwurfsstimme. Getestet mit Python 3.14.

## Ablauf

1. **Szene** schreiben: Klasse `Video(MCSzene)` mit der Methode `inhalt()`, die mit `self.einstieg(...)` beginnt. Im Kopf der Datei stehen zwei Zeilen: die Kernidee und ob das Beispiel vom Musterbeispiel abweicht. Ausgangspunkt ist eine der Vorlagen oben.
2. **Entwurf** rendern (540 × 960, etwa eine Minute):

   ```powershell
   videos\.venv\Scripts\python videos\render.py videos\checks\<gebiet>\<lernbereich>\<NN>-<sammlung>.py
   ```

   Ausgegeben werden Dauer, Wortzahl und alle Objekte außerhalb des sichtbaren Bereichs.
3. **Prüfbogen** durchsehen: `media/pruefung/<check_id>/pruefbogen.md` zeigt je Sprechabschnitt das Standbild mit dem Sprechtext (Überlappungen, Lesbarkeit, fachliche Richtigkeit). Er wird bei jedem Entwurf neu erzeugt.
4. **Einsprechen** (wenn das Video die eigene Stimme bekommen soll): siehe „Eigene Stimme einsprechen“.
5. **Final** rendern (1080 × 1920, 30 Bilder pro Sekunde) mit `--final`. Das Video landet in `ausgabe/<gebiet>/<lernbereich>/` und heißt `<NN> <Schlagwort> <Lernbereichsname>.mp4`, etwa `02 LGS 3x3 Lineare Gleichungssysteme.mp4`. YouTube übernimmt den Dateinamen beim Hochladen als Titel und ersetzt Bindestriche durch Leerzeichen; Schlagwort und Lernbereichsname aus `_data/checks.json` müssen deshalb als Dateiname taugen (Regel in `docs/datenmodell.md`). Ein früheres Video des Checks wird ersetzt. Bei Randverstößen oder unvollständigen Aufnahmen wird nichts ausgegeben. Zusätzlich entsteht das Vorschaubild der Website `assets/img/videos/<check_id>.webp` (Bild und Frage am Ende des ersten Sprechabschnitts, 720 × 1280); es gehört ins Repo.
6. **Hochladen** auf YouTube (als Short) und die Video-ID im Feld `video` des Checks in `_data/checks.json` eintragen (die 11 Zeichen aus `youtube.com/shorts/<ID>`). Damit erscheint das Video im Modul „Video“.

## Regeln für ein Video

- Umfang: Ziel 60–90 Sekunden, Richtwert höchstens 200 Wörter Sprechtext, Obergrenze 180 Sekunden.
- Einstieg (für alle Videos gleich, `self.einstieg(...)`):
  1. Ein kennzeichnendes Bild entsteht, am besten eines, mit dem das Video weiterarbeitet (hier der Graph), sonst ein Bild mit Symbolcharakter. Das erste Bild ist nicht leer.
  2. Dazu erscheint die Frage, gesprochen und geschrieben, weiß und ohne Farbcode. Sie steht in der Du-Form und benennt das Thema sofort, nach dem Muster „Wie bestimmst du Hoch- und Tiefpunkte?“ (der umgedrehte Kompetenzsatz des Checks). Die Frage bleibt kurz, höchstens zwei Zeilen; eine nötige Ergänzung steht als `zusatz` kleiner darunter und wird mitgesprochen, etwa „(mit bedingten Wahrscheinlichkeiten)“.
  3. Begrüßung: Unter der Frage erscheint das Logo mit Lichtschein, darunter `mathechecks.de` (wie im Schlussbild, nur kleiner); gesprochen wird `MCSzene.begruessung`.
  4. Das Logo wandert in die Ecke und bleibt dort; erst jetzt erscheint die Kopfzeile.
- Die Kopfzeile ist freiwillig. Sie zeigt das Gegebene, auf das sich die Rechnung durchgehend bezieht (etwa den Funktionsterm). Steht das Gegebene schon auf der Bühne, bleibt sie zunächst leer und nimmt am Ende das Ergebnis auf (Check 02 der linearen Gleichungssysteme).
- Das Video bereitet auf die Trainingsaufgabe des Checks vor. Maßgeblich sind deren Teilaufgaben (Export unter `aufgaben/exports/json/<gebiet>/<lernbereich>/<sammlung>.json`, Arten der Teilaufgaben im zugehörigen Generator): Jede Art von Teilaufgabe soll im Video vorkommen oder bewusst weggelassen sein; nicht jede muss durchgerechnet werden. Das Bild entspricht dem der Aufgabe (etwa ein vollständig ausgefülltes Baumdiagramm).
- Ein Video trägt eine Kernidee. Das Musterbeispiel ist nur Orientierung: Es rechnet nicht immer die Trainingsaufgabe vor, sondern erläutert teils allgemeiner. Sachzusammenhang und Zahlen werden möglichst übernommen, aber das Video zeigt nur so viele Fälle, wie die Kernidee braucht (Check 05 der Binomialverteilung: fünf von dreizehn Ereignissen, je eines pro Schwierigkeit, und ein Lösungsweg statt zwei).
- Das Video steht für sich und ist unabhängig vom Skript-Szenario: keine Firmen- oder Personennamen und keine Einheitenvereinbarungen aus dem Skript, kein Bezug auf andere Videos. Der Sachzusammenhang bleibt allgemein („ein Unternehmen“, „ein Monopolist“). Regel: `docs/inhalte.md`, „Unabhängig vom Skript-Szenario“.
- Ein Check bekommt genau ein Video. Gehört zum Check auch die Abgrenzung (etwa „binomialverteilt oder nicht“), kommt sie als kurzer eigener Fall ins selbe Video.
- Nummern stehen nur für einen Ablauf. Checks ohne festen Rechenweg (Textverständnis, viele Fallarten, Diagramme lesen) bekommen keine nummerierten Schritte, sondern Abschnitte mit einfacher Überschrift oder mehrere kurze Fälle nach demselben Muster: Wortlaut, Bild, Rechnung.
- Geht es um das Lesen eines Diagramms, zeigt das Video vor allem, wo welche Größe steht und welche nicht dort steht. Die entscheidende Unterscheidung des Checks bekommt einen eigenen Abschnitt, in dem beide Fälle untereinander stehen (Check 03 der bedingten Wahrscheinlichkeiten: $P_A(B)$ ablesen, $P_B(A)$ rechnen).
- Das Video erklärt, wie es geht. Fehlerwarnungen gehören nicht hinein; nur eine bekannte Fehlvorstellung darf ausnahmsweise ausdrücklich angesprochen werden.
- Vor dem Schluss steht eine Kurzfassung ohne Überschrift, die den Tipps des Checks folgt: bei einem Ablauf die nummerierten Schritte oder Leitfragen (Baustein `kurzfassung`), sonst eine Übersicht ohne Nummern mit Punkten in der Stimmungsfarbe (Baustein `aufzaehlung`, etwa Stichwort und zugehörige Größen unter „ablesen“ und „rechnen“).
- Schluss: für alle Videos gleich und nicht je Video zu schreiben. Das Logo wandert aus der Ecke in die Bildmitte, dazu „Jetzt bist du dran.“ und die Adresse; gesprochen „Jetzt bist du dran. Bis zum nächsten Check!“. Text und Ton stehen in `MCSzene` (`schlussbild`, `schlusston`).
- Sprache: direkt, verbindlich und motivierend; „du“ in Einstieg und Schluss, „wir“ beim Rechnen. Lockere Wendungen und Anglizismen sind erlaubt, Fachbegriffe bleiben exakt wie im Skript des Lernbereichs.
- Das Bild muss ohne Ton verständlich sein. Der Sprechtext wird so geschrieben, wie er gesprochen wird („x Quadrat“). Eine eigene Untertiteldatei gibt es nicht; die automatischen Untertitel von YouTube genügen.
- Zahlen stehen im Sprechtext als Ziffern, damit sie sich beim Einsprechen schnell lesen lassen: „50.000 Euro“ (Tausenderpunkt ab 10 000), „1,04“, „3 %“, „2,5 %“, „16-mal“. In Worten bleiben Ordnungszahlen („die zweite Ableitung“), der Artikel „ein“ und Indizes von Variablen („K null“, „x eins“, „p zwei“).
- Einblendungen hängen am Ton, nicht an festen Sekunden: `self.warte_bis(0.6)` wartet, bis 60 % des laufenden Sprechtexts gesprochen sind. So passen die Zeiten auch nach einem Stimmwechsel.
- Keine Originalaufgaben aus `muster-pruefungen/`.

## Gestaltung

Alles Gestalterische steht in `mcvideo/theme.py` und gilt nach dem Neurendern für alle Videos.

- Schrift wie auf der Website (Inter), Formeln setzt LaTeX. Wörter stehen nicht in Formeln, sondern als Text daneben (`reihe`). Steht eine Formel mitten in einem Satz, sitzen Text und Formel mit `reihe(..., grundlinie=True)` auf einer gemeinsamen Schriftgrundlinie, sonst wirkt die Formel verschoben. Unterlängen werden dabei herausgerechnet, bei Text (g, p, y …) wie bei Formeln (Indizes wie $H_0$, Dezimalkomma wie $0{,}0287$); eine Zeile wie „Fehler 1. Art: 0,0287“ braucht deshalb keine Handkorrektur.
- Zwei Farbebenen:
  - Stimmungsfarbe (`MARKE`, das Violett der Website), gedämpft und nur in Flächen und Rändern: Schimmer im Hintergrund, getönte Karte, Schrittnummern, Lichtpunkt beim Zeichnen, Schlussbild. Sie ist nie Schrift- oder Linienfarbe in der Rechnung und in allen Gebieten dieselbe, damit die Objektfarben in jedem Video dasselbe bedeuten.
  - Objektfarben, kräftig: Was zusammengehört, hat dieselbe Farbe, im Bild wie in der Rechnung. `HERVOR` (Orange) ist das Objekt, um das es gerade geht (Tangente und ihre Steigung, Kandidaten, die gesuchte Größe); `ROSE` und `BLAU` unterscheiden ein Paar (Hoch- und Tiefpunkt); `TUERKIS` und `GRUEN` stehen für weitere Objekte bereit. `BLAU` ist ein Himmelblau, damit es sich vom Violett absetzt.
- Farben sparsam einsetzen, in dieser Rangfolge:
  1. Weiß ist die Grundfarbe für Text, Überschriften und Rechnung, Grau für Nebensächliches.
  2. Orange (`HERVOR`) ist die erste Betonungsfarbe; viele Videos kommen mit Weiß und Orange aus. Orange darf auch einzelne Wörter im Wortlaut einer Aufgabe markieren (Signalwörter).
  3. Weitere Objektfarben kommen erst dazu, wenn mehrere Dinge gleichzeitig unterschieden werden müssen. Sie gehören zu einem Objekt im Bild (Punkt, Linie, Ast) und zu dem Wert, der daran abgelesen oder berechnet wird; erklärender Text bleibt weiß oder grau.
  4. Das erste Bild kommt ohne Objektfarben aus. Farben kommen nach und nach dazu, in der Regel eine oder ein Paar pro Abschnitt; erst die Kurzfassung darf alle als Legende zeigen.
  5. Größen, die in jedem Abschnitt alle zugleich vorkommen (etwa $K_0$, $K_n$, $p$ und $n$), bekommen keine eigenen Farben: Zugeordnet wird über den Ort im Bild, betont über Bewegung. Orange bleibt dann der gesuchten Größe vorbehalten (Check 02 der Zinseszinsrechnung).
- Objekte werden nur über die Schriftfarbe gekennzeichnet, ohne farbige Hinterlegung.
- Bewegung mit Bedeutung: `zeichnen` baut eine Linie mit mitlaufendem Lichtpunkt auf; `welle` markiert die Stelle, an der gerade etwas passiert; `auftritt` blendet Text ein.
- Bildaufteilung von oben nach unten: Kopf (Logo, Titel), Bühne auf einer Karte (`self.buehne()`), Tafel (Rechnung, Text). `self.tafel(...)`, `self.achsen(...)` und `self.auf_buehne(...)` passen Inhalte in ihren Bereich ein. `achsen` beschriftet die Achsen mit `namen=("x", "y")`; im Sachzusammenhang etwa `namen=("t", "a(t)")`.
- Die Höhe der Bühne richtet sich nach dem Bild: volle Höhe für einen Graphen, flach (`self.buehne(hoehe=2.5)`) für ein Bild, das nur begleitet, etwa den `Zahlenstrahl`. Die Tafel rückt dann nach oben und bekommt mehr Platz; die Schrift darf dort größer sein. So bleibt auch bei textlastigen Checks ohne tragendes Bild die obere Bildhälfte nicht leer.
- Ein Bild stützt jedes Video, auch textlastige: Auf dem `Zahlenstrahl` erscheint der Bereich, von dem der Text spricht; `Versuche` zeigt einzelne Versuche, wenn es nicht um eine Anzahl geht.
- Matrizen: `ErweiterteMatrix` zeigt ein LGS in Matrixform mit Zeilennamen und hält den aktuellen Stand der Zahlen (`werte`). `gleichungen()` setzt das LGS als Gleichungen, `aus_gleichungen()` lässt die Koeffizienten von dort in die Matrix wandern; mit `spaltenweise=True` stehen Unbekannte und Rechenzeichen in Spalten untereinander, auch wenn einer Gleichung eine Unbekannte fehlt. Ein Eintrag mit Parameter ist ein `Parameterterm(c, k)` für $c\cdot r+k$; er rechnet in den Zeilenumformungen wie eine Zahl mit (Check 05). Umformungen stehen wie im Heft rechts neben der Zeile; `self.zeilenumformung(matrix, zeile, faktor, basis, ...)` zeigt darunter die Nebenrechnung in denselben Spalten (`nebenrechnung`) und ersetzt danach die Zeile. Ein negativer Faktor addiert das Vielfache („I+8·III“). Zeilennamen sind aufrechte römische Zahlen.
- Inverse (Gauß-Jordan): `ErweiterteMatrix(..., links=3)` setzt den Strich hinter die dritte Spalte, für $(A\mid E)$. `self.umformungen(matrix, [(zeile, faktor, basis), (zeile, faktor)], ...)` formt ohne Nebenrechnung um, auch mehrere Zeilen auf einmal; `(zeile, faktor)` multipliziert die Zeile („·(−1)“). Dabei wandert eine Kopie der Basiszeile sichtbar in die Zielzeile. `farben` färbt die neu entstandene 0 oder 1 orange, `entfaerben()` setzt alles zurück; `links_block()` und `rechts_block()` liefern die Einträge vor und hinter dem Strich (am Ende E und $A^{-1}$). Die Nebenrechnung nur bei der ersten Umformung zeigen, damit klar wird, dass sie für die ganze Zeile gilt.
- Matrix ohne Strich: `Matrix(werte)` mit runden Klammern; Einträge sind Zahlen oder TeX (etwa Platzhalter `"a_{11}"`, `"6+t"`). `zeile(i)`, `spalte(j)`, `alle()` zum Färben, `nummern()` setzt Zeilennummern links und Spaltennummern oben (mit `zeilen=`, `spalten=` Namen statt Nummern), `setze(i, j, wert)` ersetzt einen Eintrag. Matrizenprodukte: `zeile_mal_spalte(a, i, b, j)` liefert die Rechnung „2·1+(−1)·0+3·2=8“ mit den Faktoren der Zeile in `ROSE` und der Spalte in `BLAU`; `quellen` sind die Paare (Eintrag, Faktor) für `TransformFromCopy`, `ergebnis` der letzte Teil. Zeilen sind in der Matrizenrechnung `ROSE`, Spalten `BLAU`, der berechnete Eintrag `HERVOR`.
- Verflechtungsdiagramme: `Verflechtungsdiagramm` zeigt einen zweistufigen Produktionsprozess wie auf der Website (Rohstoffe oben, Zwischenprodukte in der Mitte, Endprodukte unten, der Bedarf am Pfeil). Ein Pfeil heißt `(stufe, von, nach)` mit Indizes ab 0; dasselbe Tripel nennt den Eintrag der Produktionsmatrix. `matrix(stufe)` liefert die Matrix zu den Pfeilen (ohne Pfeil 0), `randnamen(stufe)` die Namen der Güter an ihrem Rand (Zeile = Input, Spalte = Output). `markiere` hebt Pfeil, Knoten und Matrixeintrag gemeinsam hervor: Pfeil, Wert und Eintrag in `HERVOR`, mit `von=ROSE, nach=BLAU` Input und Output samt Zeilen- und Spaltenname als Paar; `nur="diagramm"` oder `nur="matrix"` beschränkt das auf eine Darstellung. Gesuchte Werte (`luecken`) stehen als Name am Pfeil oder in der Matrix; `loese` lässt den Wert aus der anderen Darstellung an seinen Platz wandern. `umbenennen` gibt den Gütern die Namen eines Sachzusammenhangs (K, L, S).
- Baumdiagramme: `Baumdiagramm` zeigt zwei Ereignisse A und B wie auf der Website (von links nach rechts, Wahrscheinlichkeiten an den Ästen, Produkte an den Pfadenden). `markiere` färbt die Äste und Pfadenden, um die es gerade geht, in der Farbe der zugehörigen Zahlen in der Rechnung; mit `knoten=False` bleiben die Kreise ungefärbt, wenn nur Werte verglichen werden (Check 02: zweite Stufe oben und unten gleich). Mit `luecken=(…)` stehen in offenen Feldern die Feldnummern ① bis ⑩ wie auf der Website (Baustein `feldnummer`, auch für die Rechnung); `fuelle(nr, quelle=…)` lässt den Wert aus der Rechnung (oder von einem anderen Ast) in das Feld wandern.
- Allgemeine Baumdiagramme: `BaumAllgemein` zeigt Bäume beliebiger Form wie `baumdiagramm-allgemein.html` (benannte Ausgänge, mehr als zwei Äste je Knoten, früher endende Pfade). Der Baum ist eine verschachtelte Liste `[("B", [("R", []), ("V", [])]), ("Z", [])]`; Äste und Pfadenden heißen nach ihrem Pfad („BV“, „Z“). Alle Werte sind zu Beginn unsichtbar: `aufbau()` zeigt nur die Form, `zeige(art, pfad, quelle=…)` trägt eine Angabe ein (etwa aus dem Wortlaut), `nummern()` blendet die Feldnummern der offenen Felder ein, `fuelle`, `markiere` und `betone` wie beim `Baumdiagramm`. Der Wert des untersten Astes eines Knotens steht unter dem Ast, alle anderen darüber. Ausgänge heißen im Pfad mit einem Zeichen; `namen={"g": r"\overline{G}"}` gibt ihnen eine andere Aufschrift (Gegenereignis).
- Vier-Felder-Tafeln: `VierFelderTafel` zeigt die Tafel wie im Training (erstes Ereignis in den Spalten, zweites in den Zeilen, Summen in letzter Spalte und Zeile). Übergeben werden die vier inneren Werte in der Reihenfolge der Feldnummern ① A∩B, ② A∩B̄, ③ Ā∩B, ④ Ā∩B̄; die Ränder ⑤–⑧ rechnet der Baustein aus. `namen=("I", "T")` gibt den Ereignissen andere Buchstaben. `luecken`, `fuelle(nr, quelle=…)`, `markiere` (Feldnummer → Farbe, dazu `koepfe` wie `{"A": BLAU}`) und `betone` wie beim `Baumdiagramm`. Bedingte Wahrscheinlichkeit: Teil (inneres Feld) `HERVOR`, Ganzes (Rand der Bedingung samt Kopf) `BLAU` (Checks 04–06 der bedingten Wahrscheinlichkeiten).
- Wahrscheinlichkeitsverteilungen: `Verteilungstabelle` zeigt die Tabelle wie auf der Website (Kopfspalte $x_i$ und $P(X=x_i)$, darunter Linien). Unbekannte stehen als Buchstabe in der Zelle und lassen sich mit `farben={(zeile, spalte): HERVOR}` färben; `None` lässt eine Zelle leer. `setze(zeile, spalte, tex, farbe, quelle=…)` lässt einen Wert aus der Rechnung oder vom Baum in die Zelle wandern, `spalte(j)` liefert Wert und Wahrscheinlichkeit einer Spalte (etwa für den Erwartungswert), `faerbe` und `betone` wie bei den anderen Bausteinen. Stehen Beschriftungen unter den Spalten, sorgt `spaltenbreite` für genug Platz (Zufallsgrößen, Checks 01–05).
- Punktefeld: `Punktefeld` zeigt Personen (oder Ergebnisse) als Gitter, Ereignisse als durchsichtige Kästen in ihrer Farbe wie im Kontextbild, den Namen außen daneben (`zeige`). `markiere(ganzes, teil, kasten)` lässt alle außerhalb des Ganzen zurücktreten, färbt den Teil und hebt den Kasten der Bedingung hervor: Wahrscheinlichkeit als Teil durch Ganzes. Kästen, die über das ganze Feld reichen, machen die Ereignisse unabhängig; für bedingte Wahrscheinlichkeiten deshalb Kästen wählen, die das nicht tun.
- Venn-Diagramme: `Venn` zeigt die Ergebnismenge als Rechteck mit den Kreisen A und B wie `visuals/venn.js` (`omega="X"` wie im Training, sonst Ω). Die vier Teilflächen heißen wie dort `a` (nur A), `ab`, `b` (nur B) und `n` (außerhalb). `markiere(*flaechen)` füllt Teilflächen orange und lässt Elemente außerhalb zurücktreten; `elemente={"a": ["2", "4"], …}` setzt Ergebnisse in ihre Fläche (`aufbau()` zeigt nur die Form, `zeige_elemente()` die Ergebnisse). `schicht(*flaechen, farbe=…)` legt eine durchsichtige Schicht darüber: Zwei Schichten (A `ROSE`, B `BLAU`) machen die doppelt gezählte Überlappung sichtbar (Satz von Sylvester). `ort(flaeche)` liefert die Mitte einer Teilfläche, etwa für `welle` oder eine Beschriftung (Zufallsexperimente, Checks 01, 05, 06).
- Histogramme: `Histogramm` zeigt die Binomialverteilung mit dem Wert von p rechts oben. `faerbe` färbt Bereiche samt ihren Grenzen in der Beschriftung (Hypothesentests: Ablehnungsbereich `ROSE`, Annahmebereich `BLAU`), `zu` wechselt p bei gleichem Maßstab (etwa von $p_0$ zu $p_1$). Mit `kumuliert=True` zeigen die Balken $P(X\leq k)$. `y_werte` (etwa `(0.1, 0.2)`) legt Hilfslinien mit Beschriftung an, damit sich Balkenhöhen ablesen lassen; `ablesen(k, farbe)` zieht dazu eine gestrichelte Linie vom Balken zur Beschriftung (Checks 04 und 05 der Binomialverteilung). Gesprochen wird „Annahmebereich“ und „Ablehnungsbereich“, nicht „A“ und „A quer“.
- Was beim Rechnen stehen bleiben soll (etwa Hypothesen mit Annahme- und Ablehnungsbereich als `tabelle`), setzt `self.oben_auf_tafel(...)` oben auf die Tafel; `self.tafel(..., unter=...)` ordnet die Rechnung darunter an.
- Mehrere Formelzeilen einer Umformung richtet `untereinander(...)` am Gleichheitszeichen aus (mit `an=r"\leq"` an einem anderen Zeichen); jede Zeile ist eine `formel` aus mehreren Teilen. Eine Summe aus vielen Produkten (etwa Stückkosten mal Menge für vier Endprodukte) steht als ein Produkt je Zeile mit der Summe darunter, nicht in einer Zeile: Die wäre zu breit und würde verkleinert.
- Zeitstrahl (Finanzmathematik): `Zeitstrahl` zeigt links den früheren und rechts den späteren Zeitpunkt. Über dem Strahl stehen die Zeitangaben, darunter Beträge und Zins. `zeige` ersetzt einzelne Angaben; `uebernimm` lässt ein Ergebnis aus der Rechnung an die Stelle des Fragezeichens wandern.
- Phasenstrahl (Zinssatzwechsel): `Phasenstrahl` ist ein Zeitstrahl mit Teilstrich am Übergang zweier Zinsphasen, schematisch statt maßstäblich, damit die Beträge nebeneinander passen. Über den Phasen stehen Dauer und Zinssatz (`phase1`, `phase2`), darunter `anfang`, `mitte` (Zwischenwert) und `ende`. `phase(nr)` legt eine Fläche in der Stimmungsfarbe unter die Phase, in der gerade gerechnet wird; `zeige`, `uebernimm` und `betone` wie beim `Zeitstrahl`.
- Zahlungsplan (Kapitalvergleich): `Zahlungsplan` zeigt je Angebot eine Zeile mit den Zahlungen an ihren Jahren und rechts die Spalte „Barwert“. `bogen` zeichnet den Abzinsungspfeil von einer Zahlung zurück auf heute, `faerbe` färbt die Zahlung, `barwert` lässt den Barwert aus der Rechnung rechtsbündig in die Spalte wandern. Eine Rente steht mit `renten={"C": (r"4\,500", 1, 8)}` als Punkt an jedem Zahlungsjahr und einer gemeinsamen Beschriftung „je 4 500 €“ (Rentenrechnung, Check 06).
- Rentenstrahl (Rentenrechnung): `Rentenstrahl` ist ein schematischer Zeitstrahl mit den Jahren 0, 1, 2, …, n−1, n und den Raten als Punkten mit Beschriftung. Nachschüssig liegen sie am Ende der Jahre, vorschüssig am Anfang. `raten_zu(tex, farbe, vorschuessig)` ändert Beschriftung (etwa „+3 000“, „−5 000“), Farbe und Zahlungsweise in einem Schritt (`zahlweise` und `rate` sind Kurzformen; nicht beide im selben `play`). Unter dem Strahl liegen die Plätze `barwert` (links, auch $K_0$) und `endwert` (rechts, auch $E_n$); `zeige`, `uebernimm` und `betone` wie beim `Zeitstrahl`, `betone("raten")` lässt die Raten pulsieren.
- Tilgungsplan (Tilgungsrechnung): `Tilgungsplan` zeigt die Spalten wie im Training (Restschuld Anfang, Zinsen, Tilgung, Annuität, Restschuld Ende), eine Zeile je Jahr; `None` in der Liste der Jahre setzt eine Auslassung (⋮), etwa `(1, None, 10, 11, None, 25)`. `zeige(jahr, spalte, tex, farbe, quelle=…)` füllt eine Zelle (auch „?“ für eine Lücke) und lässt den Wert aus der Rechnung dorthin wandern, `uebertrag(jahr)` die Restschuld am Ende an den Anfang des Folgejahres; `zeile(jahr)` legt eine Fläche unter die Zeile, in der gerade gerechnet wird, `betone` und `faerbe` wie bei den anderen Bausteinen. Beträge setzt `geld(wert)` (schmaler Tausenderabstand, Dezimalkomma). Die Tabelle braucht die ganze Bühnenbreite; die Rechnung darunter trägt deshalb möglichst wenige, dafür große Zeilen.
- Wertetabellen: `Wertetabelle(werte, funktionswerte, name="f(x)")` zeigt die Tabelle wie im Training (Kopfspalte $x$ und $f(x)$, Linien); `None` lässt eine Zelle leer. `bogen(j, "+2", farbe, oben=True)` setzt die Änderung von Spalte j zur nächsten als Bogen über die x-Zeile (Schritt in x, `BLAU`) oder mit `oben=False` unter die Funktionswerte (Änderung, `ROSE`); `setze`, `faerbe` und `betone` wie bei der `Verteilungstabelle` (lineare Funktionen, Checks 01 und 04).
- Gitter: `self.achsen(..., gitter=True)` legt blasse Linien an jeden Teilstrich, wenn Gitterpunkte abgelesen werden. `steigungsdreieck(achsen, x1, y1, x2, y2, dx="2", dy="-3")` zeichnet erst die waagrechte Seite ($\Delta x$, `BLAU`), dann die senkrechte ($\Delta y$, `ROSE`) samt Beschriftung, passend zum `bruch` (lineare Funktionen, Checks 01–03, 05).
- Graphen: `graph_im_bild(achsen, f)` zeichnet einen Graphen nur dort, wo er im Koordinatensystem liegt (Parabeln, die oben oder unten hinauslaufen); `tangente(achsen, x0, y0, steigung)` liefert ein Tangentenstück fester Bildlänge (auch für eine wandernde Tangente mit `always_redraw`); `bruch(zaehler, nenner)` setzt einen Bruch aus zwei Formeln, die sich einzeln färben lassen (mittlere Änderungsrate: Zähler `ROSE`, Nenner `BLAU` wie die Seiten des Steigungsdreiecks).
- Regression: `abweichungen(achsen, punkte, f)` liefert die senkrechten Strecken von den Punkten zum Graphen und die zugehörigen Quadrate (Gruppe aus beidem). `zeilennamen(block, r"\mathrm{I}", …, None)` setzt Zeilennamen oder Umformungen bündig vor die Gleichungen aus `untereinander`. Ein Graph, der wieder verschwinden soll, wird mit `Create(graph), lichtpunkt(graph.copy())` gezeichnet statt mit `zeichnen`: Dessen Lichtschein bliebe beim Ausblenden stehen.
- Wortlaut einer Aufgabe: `wortlaut` setzt ihn in Anführungszeichen, eine Bildzeile je Argument; Signalwörter erscheinen orange.
- Geldbeträge: `betrag` setzt das Eurozeichen in der Hausschrift hinter die Formel, weil LaTeX hier kein Eurozeichen setzt (`\text{€}` bleibt leer).
- Ein Wert, der weiterverwendet wird, behält seine Farbe und wandert sichtbar an die Stelle, an der er eingesetzt wird (Rückwärtseinsetzen).
- Bleibt unter der Rechnung Platz frei, rückt `self.tafel(...)` den Block ein Stück nach unten (`TAFEL_LAGE` in `theme.py`), damit das Bild gleichmäßiger gefüllt ist. Leere Flächen sind in Ordnung.
- Zeichen und ihre Bedeutung stehen zweispaltig bündig (`legende`).
- Sichtbarer Bereich: Der untere Rand und die Bedienleiste rechts unten bleiben frei, weil die Shorts-Oberfläche sie überdeckt. Die Werte in `theme.py` sind Richtwerte und noch nicht am Handy geprüft.
- Zahlen mit Dezimalkomma: `Dezimalzahl` statt `DecimalNumber`.

## Stimme

Entwürfe sprechen mit gTTS (kostenlos, braucht Internet). Der Ton wird je Sprechabschnitt in `media/voiceovers/` zwischengespeichert; ändert sich ein Text, wird nur dieser Abschnitt neu erzeugt. Die Entwurfsstimme wird an einer Stelle gewechselt, in `mcvideo/stimme.py`.

### Eigene Stimme einsprechen

Erst wenn Bild und Text stehen (Entwurf mit der Entwurfsstimme abgenommen), wird eingesprochen:

```powershell
videos\.venv\Scripts\python videos\aufnahme.py videos\checks\<gebiet>\<lernbereich>\<NN>-<sammlung>.py
```

Das öffnet eine lokale Seite im Browser (beim ersten Mal das Mikrofon freigeben). Sie zeigt je Sprechabschnitt den stummen Videoausschnitt und groß den Sprechtext. Die Texte stammen aus dem Bericht des letzten Entwurfs; fehlt er oder ist er älter als die Szene, rendert `aufnahme.py` den Entwurf vor dem Start neu.

| Taste | Wirkung |
|---|---|
| Leertaste | Aufnahme starten; während der Aufnahme: speichern und direkt den nächsten Abschnitt aufnehmen |
| Enter | Aufnahme beenden und speichern |
| Esc | Aufnahme verwerfen |
| A | Aufnahme des gewählten Abschnitts zum Videoausschnitt anhören |
| ↑ ↓ | Abschnitt wählen (oder in der Liste anklicken) |

- Ein Abschnitt lässt sich beliebig oft neu aufnehmen; die neue Aufnahme ersetzt die alte. Stille und Tastenanschlag an Anfang und Ende werden abgeschnitten, die Lautstärke wird angeglichen.
- „Entwurf neu rendern“ baut das Video mit den Aufnahmen: Die Einblendungen richten sich dann nach der eigenen Sprechdauer. Danach „Ganzes Video ansehen“.
- „Final rendern“ entspricht `render.py --final`. Ein finales Video entsteht nur mit einer Stimme: entweder sind alle Abschnitte eingesprochen oder keiner.
- Die Aufnahmen liegen als MP3 unter `videos/aufnahmen/<gebiet>/<lernbereich>/<NN>-<sammlung>/` (derselbe Teilpfad wie die Szene) und gehören ins Repo: Zusammen mit der Szene sind sie die Quelle des fertigen Videos. `render.py` verwendet sie automatisch.
- Eine Aufnahme gehört zu genau einem Sprechtext (Kennung am Ende des Dateinamens). Wird der Text geändert, spricht diesen Abschnitt wieder die Entwurfsstimme, bis er neu aufgenommen ist; `render.py` nennt die betroffenen Abschnitte in der Zeile „Stimme“.
- Begrüßung und Schluss werden für jedes Video neu gesprochen, nicht zentral gespeichert.

## Einbindung in die Website

Modul „Video“ in jedem Lernbereich (`lernbereiche/<gebiet>/<lb>/video.md`, Reiter zwischen Kompetenzliste und Warm-Up). Es zeigt nur Checks mit Feld `video` in `_data/checks.json`, eine Karte pro Check, ein Check zur Zeit (Anker `#check-<Nummer>`). Es läuft höchstens ein Video: Startet ein anderes oder verschwindet es aus dem Bild, pausiert es. Keine Quote, keine XP.

| Datei | Rolle |
|---|---|
| `_includes/module/video-content.html` | Gerüst der Seite |
| `assets/js/modules/video.js` | Abspieler |
| `assets/css/video.css` | Styling (Präfix `vid-`) |
| `assets/img/videos/<check_id>.webp` | Vorschaubild aus `render.py --final` |

- **Datenschutz:** Beim Seitenaufruf wird nur das eigene Vorschaubild geladen, keine Verbindung zu YouTube. Erst der Klick auf das Bild lädt die YouTube-IFrame-API und den Player (`youtube-nocookie.com`, `rel=0`) und startet das Video; Abschnitt „YouTube-Videos“ in `datenschutz.md`. Im Kartenkopf steht rechts der Link „Auf YouTube ↗“.
- **Ein Klick:** Auf dem Desktop startet das Video direkt. Auf iPhone und iPad kann Safari den automatischen Start verweigern; dann bleibt der Play-Knopf von YouTube stehen und ein zweites Tippen ist nötig.
- **Ende:** Statt der YouTube-Vorschläge erscheint eine eigene Fläche mit „Nochmal“. Einen Verweis auf das nächste Modul gibt es in der Karte nicht, die Modulleiste steht direkt darüber.
- Fehlt das Vorschaubild, zeigt die Karte stattdessen den Kompetenzsatz.
- **Cache:** nach Änderungen an `video.js` den `?v=` des Imports in `assets/js/app.js` und den von `app.js` in `_layouts/module.html` erhöhen; nach Änderungen an `video.css` `page_css` in allen `video.md`.
