# Warm-Up pro Check

Kurzer, interaktiver Einstieg in **einen** Check, so kurz wie möglich, so lang wie nötig. Es übernimmt die Rolle eines Erklärvideos:

- **Idee:** Erst wird der Kern zum Durchklicken erklärt.
- **Zuschauen:** Dann wird ein Beispiel vorgerechnet.
- **Mitmachen:** Danach rechnen die Lernenden mit abnehmender Hilfe mit und wechseln ins Training.

**Status:** Das Warm-Up ist in jedem Lernbereich in der Modulwahl zwischen Video und Training verlinkt (`_includes/module/kopf.html`). Es zeigt nur die Checks, für die Warm-Up-Daten existieren; ohne Daten erscheint ein Hinweis. Direktaufruf eines Checks: `…/<lb>/warmup.html#check-<Nummer>`. Die Übersicht `/warmup.html` (`warmup.md` im Wurzelverzeichnis) wird automatisch erzeugt. Für angemeldete Nutzer gibt jeder richtig gelöste bewertete Schritt (`auswahl`, `eingabe`, `zuordnen`, `markieren`) sofort XP; bei Abschluss wird zusätzlich ein Ereignis `warmup` mit den Versuchen je Schritt gespeichert (Grundlage einer späteren Warm-Up-Quote).

**Gute Vorlagen:**
- `analysis/ertragsgesetzliche-kostenfunktionen/04-…`: Idee am Graphen, zwei Lösungswege
- `analysis/differentialrechnung-ganzrationaler-funktionen/05-…`: $f$ und $f'$ gemeinsam im Bild, Flächen
- `finanzmathematik/zinseszinsrechnung/01-…`: Übersichtsliste, Zuordnen als Brücke


## Leitlinien

| Phase (`phase`) | Anzeige | Inhalt | Umfang |
|---|---|---|---|
| `orientierung` | Idee | Worum geht es, Kernidee, nötige Begriffe/Formeln; am Ende ein bis drei Merksätze | 1–2 Karten, 2–4 Schritte |
| `vormachen` | Zuschauen | Musterbeispiel aus `beispiele/<NN>-<sammlung>.md`, Schritt für Schritt mit kleinen Begleitfragen | 1–3 Karten |
| `mitmachen` | Mitmachen | Neue Zahlen, Hilfe nimmt ab bis kurz vor die Trainingsaufgabe | 1–3 Karten, meist Zuordnung + eine Rechenkarte |

Insgesamt 3–8 Karten, bei kurzen Checks ist auch 1 Karte pro Phase angebracht.Richtwert höchstens etwa 15 Schritte. Checks mit vielen Kennzahlen oder Lösungswegen dürfen begründet darüber liegen.

1. **Idee: erst erklären, dann fragen.**
   - Jede Idee-Karte beginnt mit einer Erklärung (`aufdecken`/`text`).
   - Ein Gedanke pro Klick; das Bild baut sich über `zeige` mit auf. Es darf mehr zeigen als im Training, z. B. $f$ zusätzlich zu $f'$.
   - Höchstens ein bis zwei **Beobachtungsfragen**. Erlaubt ist eine Frage nur, wenn man sie ohne Vorwissen zum Check allein aus Text und Bild beantworten kann und dafür trotzdem kurz hinschauen muss. Beispiel: „Schau dir $K'$ an. Was fällt dir auf?“
   - Nicht erlaubt sind Fragen, deren Antwort gerade dasteht, und Fragen, deren Antwort erst später erklärt wird.
   - Die Leitidee ist der fachliche Kern (z. B. „Merkmal des Graphen → Gleichung“), kein Rechentrick. Rechentipps (z. B. $e^{-ct}\neq 0$, also genügt die Klammer) gehören an die passende Stelle beim Zuschauen.
2. **Jeder Klick bringt einen neuen Gedanken oder eine echte Entscheidung.**
   - Aufdecken-Schritte ohne Denkpause dazwischen zusammenfassen.
   - Keine Plausibilitäts- oder Pflichtfragen ohne echte Hürde.
   - Dasselbe Rechenmuster nicht öfter als nötig üben.
3. **Fading nach Rechenmuster, nicht nach Teilaufgaben.**
   - Beim Mitmachen nimmt die Hilfe in drei Stufen ab:
     1. Der Ansatz ist vorgegeben.
     2. Der Ansatz wird ausgewählt oder zugeordnet.
     3. Ein Teilschritt wird ohne Vorgabe gerechnet.
   - Unabhängige Teilaufgaben mit gleichem Muster z.B. einmal mit und einmal ohne Vorgabe.
   - Eine Zuordnung „Situation → Ansatz“ ist ein guter Start ins Mitmachen.
4. **Kein Doppel zum Training.**
   - Es gibt keine Karte, die einer Trainingsaufgabe entspricht. Das Fading endet kurz davor.
   - Mitmachen lieber knapp halten: Was nur noch ein weiteres Ablesen oder Einsetzen wie im Training wäre, fällt weg. Eine Rechenkarte übt vor allem die wichtigste Falle bzw. den neuen Schritt.
   - Bis zum Ende kommt möglichst jedes Eingabeformat des Trainings einmal vor.
   - Der `abschluss` ist **kurz** (ein bis drei Sätze): Prägnant das Wichtigste zusammengefasst (keine Erläuterungen zu Rundnungen o.Ä.). 
5. **Kern vor Vollständigkeit.**
   - Der häufigste Aufgabentyp und die wichtigste Falle bekommen eigene Karten. Das gilt auch für häufige Informationstypen der Aufgabensammlung, die im Musterbeispiel fehlen.
   - Seltene Sonderfälle höchstens mit einem Halbsatz im `abschluss`.
6. **Gleichwertige Lösungswege möglichst beide zeigen** (z. B. Betriebsminimum als Extremstelle von $k_v$ oder als Schnittstelle mit $K'$). Beim Mitmachen wird jeder Weg einmal geübt.
7. **Bezeichnungen wie im Skript.**
8. **Für sich verständlich und allgemein.** Kein Bezug auf das Skript-Szenario oder andere Warm-Ups (kein „wieder die …“); jedes Warm-Up nennt seinen Sachzusammenhang selbst, generisch („ein Unternehmen“, „ein neues Produkt“) statt mit Firmen- oder Personennamen. Regel: `docs/inhalte.md`, „Unabhängig vom Skript-Szenario“.
9. **Für welche Checks?** Ein Warm-Up lohnt sich bei einer neuen Idee, einem neuen Verfahren oder einer typischen Fehlvorstellung, kaum bei Routine-Varianten.


## Technik

| Datei | Rolle |
|---|---|
| `_data/warmup/<gebiet>/<lernbereich>/<NN>-<sammlung>.yml` | Eine Datendatei pro Check; Namen wie in `checks.json` (`Gebiet`, `Lernbereich`, `Nummer`, `Sammlung`) |
| `lernbereiche/<gebiet>/<lb>/warmup.md` | Modulseite pro Lernbereich (`module_key: warmup`, `page_css: /assets/css/warmup.css?v=…`); für einen neuen Lernbereich eine vorhandene kopieren |
| `_includes/module/warmup-content.html` | Check-Navigation und Bühne; Daten lädt `warmup.js` aus `lernbereiche/<gebiet>/<lb>/warmup-data.json` |
| `assets/js/modules/warmup.js` | Gemeinsamer Abspieler für alle Warm-Ups; neue Interaktionen nur als allgemeine Schritt- oder Bildtypen (auch im Prüfskript eintragen) |
| `assets/css/warmup.css` | Styling (Präfix `cw-`) |
| `_data/warmup/validate_warmup.py` | Prüfskript |

- **Metadaten:** `titel`, `kompetenz` und `nummer` ergänzt der Abspieler aus `checks.json` über `check_id`. Sie gehören nicht in die Datendatei; das Prüfskript lehnt sie ab.
- **Ablauf:** Die Schritte einer Karte erscheinen nacheinander. Der nächste erscheint erst, wenn der vorige gelöst oder aufgedeckt ist. „Weiter“ wird aktiv, wenn alle Schritte der Karte erledigt sind.


## Datenformat

```yaml
check_id: <gebiet>__<lernbereich>__<NN>
abschluss: '<p>Hinweise fürs Training …</p>'
karten:
  - phase: orientierung | vormachen | mitmachen
    titel: '…'
    text: '<p>Einleitung (HTML + LaTeX)</p>'
    visual: { … }        # optional
    schritte: [ … ]
```

### Schritte

Gemeinsame Felder: `frage` (Kopfzeile; normal gesetzt, der Abspieler macht nur die eigentliche Frage fett: den letzten Satz mit „?“, sonst den letzten mit einer Aufforderung wie „Bestimme …“/„Gesucht: …“, einen einzelnen Satz ganz; endet `frage` auf `</strong>` oder enthält `$$`, bleibt sie unverändert), `hinweis` (bei falscher Antwort), `danach` (erscheint nach Erledigung), `zeige` (Bildänderung nach Erledigung), `vorher` (Bildänderung, sobald der Schritt erscheint, z. B. den zu berechnenden Eintrag hervorheben).

| `typ` | Felder | Verhalten |
|---|---|---|
| `text` | `text` | sofort erledigt |
| `aufdecken` | `knopf`, `text` | Knopf deckt `text` auf |
| `auswahl` | `optionen[]`, `korrekt` (Index ab 0), `mischen` (Standard `true`) | falsche Antwort wird gesperrt, `hinweis` erscheint |
| `eingabe` | `felder[] {label, einheit, loesung, toleranz (Standard 0.0001), zeige, aria}`, `layout: zeile` | nach dem 1. Fehlversuch `hinweis`, ab dem 2. „Lösung zeigen“; Komma und Punkt erlaubt |
| `zuordnen` | `paare[] {links, rechts}`, `titel_links`, `titel_rechts`, `hilfe` | erst links, dann rechts tippen; rechte Spalte gemischt |
| `markieren` | `korrekt[]` (Zeilen), `bereich` (`A`/`Ay`), `hilfe` | Zeilen einer Matrix antippen; braucht `visual.typ: matrix` |

`layout: zeile` setzt die Felder nebeneinander, z. B. als Gleichung (`einheit: '$a\;+$'`).

### Bilder (`visual`) und `zeige`

| `typ` | Felder | `zeige` |
|---|---|---|
| `graph` | `funktionen[] {term, name, xmin, xmax, color}`, `xMin`, `xMax`, `yMin`, `yMax`, `xSchritt`, `ySchritt` (nur als Ausnahme, sonst wählt der Abspieler das Gitter; Regel: `docs/inhalte.md`, „Gitter“), `xAchse`, `yAchse`, `punkte[] {id, x, y, label, ax, ay, hilfslinie, sichtbar}`, `flaechen[] {id, term, von, bis, farbe, basis, schraffur, name, sichtbar}` (zwischen `term` und $x$-Achse, mit `basis` zwischen `term` und der Konstanten bzw. dem Term `basis`; `name` erzeugt einen Legendeneintrag) | `punkte: [id…]` blendet ein; `flaechen: [id…]` **ersetzt** die sichtbaren Flächen (`[]` = keine) |
| `baum` | `pa`, `pba`, `pbna`, `gegeben[]` (Felder 1–10), `modus` (`slots`/`numeric`/`symbol`); Zahlen auf 4 NKS ohne Endnullen | `slots: [n…]` füllt Platzhalter |
| `baum_allgemein` | `baum` (Kurzschreibweise wie im Include `baumdiagramm-allgemein.html`, z. B. `'B[0,4](R V[0,2\|0,08]) Z[0,25\|0,25]'`: `[Ast]` oder `[Ast\|Pfadende]`; für Bäume mit mehr als zwei Ausgängen oder endenden Pfaden) | `baum: '…'` **ersetzt** den ganzen Baum (Werte schrittweise eintragen) |
| `vierfelder` | `innen` (vier Wahrscheinlichkeiten ①–④: $A\cap B$, $A\cap\overline{B}$, $\overline{A}\cap B$, $\overline{A}\cap\overline{B}$; die Ränder ⑤ $P(A)$, ⑥ $P(\overline{A})$, ⑦ $P(B)$, ⑧ $P(\overline{B})$ rechnet der Abspieler), `gegeben[]` (Felder 1–8, ohne Angabe alle; sonst Platzhalter ① …), `spalten`, `zeilen` (je zwei Beschriftungen, Standard $A$/$\overline{A}$ und $B$/$\overline{B}$), `dezimal` (höchstens so viele Stellen, Standard 4). Aufbau und Nummern wie im Training: Spalten $A$/$\overline{A}$, Zeilen $B$/$\overline{B}$ | `slots: [n…]` trägt Felder ein (bleibt); `markiere` (Teil) und `bezug` (Ganzes, blau) heben Felder hervor und gelten bis zum nächsten `markiere`/`bezug` (`[]` hebt auf) |
| `histogramm` | `n`, `p`, `kumuliert`, `bereiche[]` (je `[a, b]`), `gegen[]` (orange), `werte[]`, `kMin`, `kMax`, `p_anzeigen` (beschriftet $n$ und das aktuelle $p$) | `bereiche`/`gegen` **ersetzen**, `werte: [k…]` beschriftet Balken, `p` wechselt die Verteilung (z. B. $p_0\to p_1$) |
| `zahlenstrahl` | `n`, `p` (dann automatisch $\operatorname{Bcd}$-Zeile), `bereiche[]`, `marke` | `bereiche` ersetzt, `marke` setzt (`null` entfernt), `p` ändert |
| `matrix` | `name`, `trenn` (Spalte des Trennstrichs, Standard vor der letzten; `false` = reine Matrix ohne Strich), `zeilen[][]` (Zahlen oder kurzer Text), `ops[]` (Spalte für Zeilenumformungen rechts daneben, LaTeX je Zeile, `''` = leer) | `zeilen`, `spalten`, `bereich` (`A`/`Ay`) heben hervor; `werte` ersetzt alle Einträge (bleibt), `ops` setzt die Umformungen (z. B. Gauß-Jordan Schritt für Schritt) |
| `produkt` | `a[][]`, `b[][]` (Ergebnis $C$ rechnet der Abspieler), `namen` (drei Beschriftungen, Standard $A$, $B$, $A\cdot B$), `dimensionen` (zeigt $m\times n$ unter jeder Matrix), `sichtbar[]`, `markiere`, `rechnung` | `markiere: [i, j]` (ab 0) hebt Zeile von $A$, Spalte von $B$ und $c_{ij}$ hervor, `null` hebt auf; `eintraege: [[i, j]…]` deckt Einträge von $C$ auf, `alle: true` alle; `rechnung: true` zeigt die Rechnung zum markierten Eintrag. Nur angegebene Schlüssel ändern den Stand |
| `verflechtung` | `stufen` (drei Listen von Namen, z. B. `[[R1, R2], [Z1, Z2], [E1, E2]]`), `stufe1[]`, `stufe2[]` (Pfeile `[von, nach, wert]`, Indizes ab 0), `matrizen` (zwei Namen wie `'$RZ=$'`: zeigt die Produktionsmatrizen unter dem Diagramm, Einträge rechnet der Abspieler aus den Pfeilen, ohne Pfeil 0), `matrizen_zeigen: false` (erst später einblenden), `luecken[] {name, stufe, von, nach, ort}` (`ort: diagramm` oder `matrix`: dort steht der Name statt des Werts) | `markiere: [[stufe, von, nach]…]` hebt Pfeil, beide Güter und Matrixeintrag hervor (`[]` hebt auf), mit `nur: diagramm` bzw. `nur: matrix` nur in einer Darstellung; `loese: [name…]` setzt die Werte der Lücken ein (bleibt); `matrizen: true` blendet die Matrizen ein |
| `venn` | `markiert[]` (Teilflächen wie im Training: `a` $=A\cap\overline{B}$, `ab` $=A\cap B$, `b` $=\overline{A}\cap B$, `n` $=\overline{A}\cap\overline{B}$), `label_a`, `label_b`, `label_x` (Standard $A$, $B$, $X$) | `markiert: [...]` **ersetzt** die markierten Teilflächen (`[]` = keine) |
| `liste` | `titel`, `eintraege[] {id, text, gleichung, erledigt}`, `ohne_haken: true` (weder Punkt noch Häkchen, für Probierlisten: Ein Häkchen hieße dort „stimmt“) | `eintraege: [id…]` hakt ab, zeigt Gleichung |

Graph-Terme werden mit math.js ausgewertet (Dezimalpunkt, z. B. `0.5x^3-6x^2`).


## Ablauf beim Erstellen

1. **Quellen lesen:**
   - `checks.json` (`Ich kann`, `Tipps`)
   - das Musterbeispiel in `beispiele/`
   - den Skript-Abschnitt zum Check
   - die Aufgabensammlung `aufgaben/exports/json/<gebiet>/<lb>/<sammlung>.json`: Welche Fragetypen kommen wie oft vor? Am besten per Skript zählen.
2. **Kern** in ein bis drei Merksätzen festlegen, dann die Karten nach den Leitlinien skizzieren.
3. **Zahlen** glatt wählen und alles per Skript nachrechnen. Fachliche Nebenbedingungen beachten, z. B. für eine ertragsgesetzliche Kostenfunktion $a>0$, $b<0$, $d>0$ und $b^2\le 3ac$.
4. **Datei schreiben**, dann `python _data/warmup/validate_warmup.py` ausführen: keine Fehler, Warnungen prüfen.
5. **Testen** (Checkliste unten).

### Fallstricke

- **Handy (~360 px):**
  - Links stehen Einleitung und Bild, rechts die Schritte; auf dem Handy und auf halbem Bildschirm steht das Bild über den Schritten. Deshalb nicht auf seine Lage verweisen („rechts“, „links daneben“), sondern neutral formulieren: „im Bild“, „in der Übersicht“.
  - Lange Formeln abgesetzt (`$$…$$`), inline nur kurze Ausdrücke. Inline-Formeln brechen nicht um: Ist eine zu lang (ab etwa 20 Zeichen, vor allem in `danach` und `hinweis`), scrollt die ganze Karte seitlich. Keine schließende Klammer direkt hinter einer Formel (`($a$ und $b$)`), sie rutscht allein in die nächste Zeile.
  - Umformungen mit `align*` untereinander, **eine Zeile pro `=`**. Nicht zusätzlich mitten im Term umbrechen (keine Fortsetzungszeilen wie `&\quad+30x+48`): Abgesetzte Formeln dürfen horizontal scrollen, auch in den schmalen Lösungskästen (`danach`, etwa 190 px).
  - Keine `\text{…}`-Erklärungen in abgesetzten Formeln.
  - Umformungsangaben mit `\quad|` statt `&&|`.
  - Ein `visual` nur verwenden, wenn es echten Mehrwert hat (Baum, Graph …), nicht für reine Begriffslisten: Auf dem Handy rutscht es unter die Schritte, auf dem Desktop nimmt es den Zuordnen-Spalten den Platz. Ereignisse ($A$: …, $B$: …) deshalb als Liste im Kartentext (`text`) nennen, Gegenereignisse $\overline{A}$, $\overline{B}$ nicht extra aufführen.
  - Antwortoptionen und Zuordnungen können nicht scrollen: Lange Gleichungen dort nach dem `=` mit `<br>` umbrechen (`'$600=$<br>$2\,600\cdot 1{,}04^n$'`).
- **YAML in einfachen Anführungszeichen:** Apostroph verdoppeln (`'K''(1)'`), für zweite Ableitungen `K^{\prime\prime}` schreiben.
- **Dezimalzahlen:** LaTeX `0{,}5`, aber `loesung: 0.5`. `<` in HTML-Texten als `&lt;` schreiben.
- **Negative Lösung in einem Feld:** Alle Felder des Schritts bekommen dann die normale Tastatur (auf iOS haben Ziffernblöcke kein Minus).
- **Cache:**
  - nach Änderungen an `warmup.js`: den `?v=` des Imports in `assets/js/app.js` erhöhen, dazu den von `app.js` in `_layouts/module.html`
  - nach Änderungen an `warmup.css`: `page_css` in allen `warmup.md` erhöhen

### Test-Checkliste

- [ ] Prüfskript ohne Fehler, Warnungen geprüft
- [ ] Alles bis zur letzten Karte durchspielbar, keine JS-Fehler; Check-Wechsel per `#check-<Nummer>` funktioniert
- [ ] Jede Auswahl einmal falsch, jede Eingabe einmal falsch (Dezimalkomma, negative Zahlen); `zeige` an der richtigen Stelle
- [ ] Keine MathJax-Fehler; Desktop, halber Bildschirm (etwa 590 px) und Handy (360–390 px) ohne seitliches Scrollen; Hell- und Dunkelmodus
- [ ] Fachlich nachgerechnet, Begriffe wie im Skript

**Playwright:** In verborgenen Tabs läuft kein `requestAnimationFrame`. Dann hängen Klicks, und Bildschirmfotos sind veraltet. Klicks dort mit `locator.dispatchEvent('click')` auslösen, Bildschirmfotos nur im sichtbaren Tab.


## Offene Punkte

- **Handy:** Unter 700 px Kartenbreite steht das Bild über den Schritten und scrollt mit; Änderungen sieht man beim Eintragen nicht immer. Bei Listen (`liste`) erscheinen neu abgehakte Einträge deshalb zusätzlich im Schritt (`.cw-echo`); für Graph, Histogramm usw. gibt es das noch nicht.
