# Design-Umbau: Entscheidungen

Stand: 2026-12-10. Sammelt, was aus den Prototypen in `docs/design-entwurf/` übernommen wird. Richtung: Variante „C mit Akzenten“ (`varianten/akzent/`). Das bisherige Design bleibt erkennbar und wird reduziert, dazu kommen wenige Akzente aus dem Heft.

Umbau schrittweise im bestehenden System, kein Neubau (Reihenfolge siehe unten).

## Entschieden

### Eingaben und Rückmeldung

- **Eingaben sitzen dort, wo der Wert hingehört,** nicht pauschal als Antwortzeile unter der Frage. Also im Punkt $H(\_\,|\,\_)$, an den Ästen eines Baumdiagramms, in den Feldern einer Vier-Felder-Tafel, in einer Wertetabelle.
- **Schülereingaben in Tinte:** Handschrift (Caveat), Füllerblau. Das gilt auch für Kreuze bei Multiple Choice und für frei geschriebenen Text (Recall, Feynman, Notizen).
- **Korrektur am Feld:** Das Eingabefeld ist ein klassischer Kasten. Nach dem Prüfen wird er grün (richtig) oder rot (falsch). Kein Kringel, kein separates Korrekturfeld.
- **Lösung als Schild am Feld (2026-12-12, Variante L2 in `tabellen.html`):** Die eigene, auch falsche Eingabe wird nie überschrieben. Die Lösung hängt als kleines grünes Schild über dem unteren Feldrand, ohne freigehaltene Zeile und ohne Nachbarn zu verdecken. Das Schild ist höchstens so breit wie das Feld und bricht sonst um. Bei Auswahlfeldern (lange Texte) steht es unter dem Feld im Fluss, damit es keine nächste Teilaufgabe überdeckt. Die Prüfzeile zeigt keine Zählung („2 von 5 richtig“), das sieht man an den Feldern; sie nennt nur, wenn Lösungen eingeblendet und nicht gewertet sind.
- **Prüfen (2026-12-12, Variante P1):** ein Knopf „Prüfen“ (und Enter) prüft alle ausgefüllten, offenen Felder; leere bleiben neutral. So lassen sich Zwischenergebnisse einzeln prüfen, ohne Haken an jedem Feld. Ein Versuch zählt nur bei neuem Wert.
- **Ein Symbol im Feld je nach Zustand (2026-12-12, M1):** offen = Mikrofon, falsch geprüft = Auge (Lösung dieses Felds), fertig = nichts. Mikrofon und Auge brauchen so denselben Platz.
- **Aufdecken an Ort und Stelle (Warm-up, Skript):** Antippen füllt genau die Stelle, die vorher als Platzhalter da war. Keine zusätzliche Zeile, kein Einblenden an anderer Stelle.

### Ruhe beim Klicken

- **Kein Layoutsprung durch Interaktion.** Ein Klick (Prüfen, Aufdecken, Auswählen) darf den übrigen Bildschirm nicht verschieben und keinen Scroll auslösen. Der Platz für Rückmeldung, Kommentar, Haken oder Hinweis ist vorher reserviert und wird nur gefüllt.
  - Praktisch heißt das: Hinweiszeilen und Rückmeldungsflächen mit fester Mindesthöhe, die leer bleiben, bis sie gebraucht werden. Platzhalter beim Aufdecken in der Größe des Inhalts. Statusmeldungen in der Aktionszeile statt in einer neuen Box. `hidden` an Elementen im Fluss ersetzen durch `visibility: hidden` oder leere Slots.
  - Achtung: Die Prototypen halten das noch nicht ein. Im Training erscheinen Hinweiszeilen und die Rückmeldebox neu und schieben die Aktionen nach unten.

### Gestaltung

- **Keine verstärkte farbige Kante oben oder links** (2–4 px-Streifen an Karten, Kästen, Zitaten). Das ist der typische generische KI-Look. Das Modul erkennt man stattdessen an einem Punkt im Modulwähler, einem leicht eingefärbten Nummernfeld und einer farbigen Überzeile.
- Allgemein weg damit: Verläufe, Leuchtflecken, Glas-/Blur-Flächen, Schattenstapel, schräge Stempel, Emojis als Symbole.
- **Keine gelben Textmarkierungen** im Skript. Keine Klebestreifen oder andere Heft-Dekoration.
- **Werkzeugleiste rechts wie bisher.** Die Werkzeuge (Rechner, Notizen, Tipps, Beispiel, KI) öffnen ein Beiblatt, dessen Breite man ziehen kann.
- **Kartenfuß für die Aktionen (2026-12-12):** ein Baustein `.check-card__fuss` (links Nebenaktion, Mitte Status, rechts Hauptknopf), fest unter dem scrollenden Kartenkörper. Training: „Alle Lösungen zeigen · Status · Prüfen“; Warm-Up: „Zurück · Weiter“; Test, Recall, Feynman folgen. Nicht gemeint ist eine Leiste am Bildschirmrand (siehe Verworfen).
- **Tabellen „Linien“ (2026-12-12, Variante A in `tabellen.html`), systemweit:** keine Grauflächen (auch nicht in den Zellen), feine Linien, Kopf nur über Schrift und eine kräftigere Linie, Summenzeile und -spalte der Vier-Felder-Tafel mit 2 px abgesetzt. Tabellen in Aufgaben (Vier-Felder-Tafel, Verteilung, Wertetabelle, Tilgungsplan u. a.) haben gleich breite Spalten und sind nur so breit wie ihre Spalten, mittig statt auf volle Breite gestreckt; Kopfzellen brechen um (entschieden 2026-12-12). Skript-Tabellen bleiben variabel.
- **Test zentriert** (eine Spalte).
- **Alles Wiederkehrende ist zentral definiert und überall gleich:** Knöpfe (Haupt, normal, still, klein), Abstände, Radien, Hover, Fokus, Übergänge, Schriftgrößen. Keine modulspezifischen Varianten derselben Sache.

## Offen

- **Hintergrund hell:** Grau (wie bisher), Warm oder ein Hauch Lila. Umschaltbar in `varianten/akzent/`.
- **Kartenoptik:** eine Fläche je Bildschirm oder Inhalt direkt auf dem Hintergrund mit Trennlinien. Ebenfalls umschaltbar.
- **Dunkelmodus:** neutral wie bisher, Tafelgrün, oder beides als Wahl.
- **Fortschritt innerhalb eines Moduls einheitlich gestalten?** Heute gibt es verschiedene Formen: Phasen im Warm-up (Idee, Zuschauen, Mitmachen), Phasen im Recall (Erinnern, Aufschreiben, Auswertung), Fragen im Test, Aufgaben im Training, Karten bei Karteikarten. Denkbar ist eine Komponente „Schrittleiste“ mit zwei Spielarten:
  - benannte Phasen (Warm-up, Recall, Feynman);
  - gezählte Einheiten (Test, Training, Karteikarten).
  
  Im Player muss sie sich mit den Schritt-Streifen der Player-Zeile vertragen.
- **Handschrift im Abschluss** (Lehrer-Notiz „72 % → 85 %“, eingekringeltes „+13“): Ist das außer der Tinte die einzige weitere Handschrift-Stelle, oder fällt sie weg?
- **Modulfarben:** Die bestehenden behalten (Teal, Amber, Blau, Lavendel …) oder neu abstimmen? Im Prototyp sind sie nur angenähert.

## Verworfen

- Variante C „Lernpfad, taktil“ (zu viel).
- Das volle Heft-Design mit Kästchenpapier, Registerreitern, Stempeln, Karteikarten-Optik und Handschrift für Hinweise. Es wirkt auf Dauer kulissenhaft, kann bei Oberstufenschülern schulbuchhaft wirken, und jedes Widget müsste das Heft-Bild mittragen.
- Rote Kringel als Korrekturzeichen. Stattdessen der Kasten.
- Feste Fußleiste am Bildschirmrand für Prüfen und Weiter (der Kartenfuß ist etwas anderes, siehe oben).
- Lösung im Feld statt der eigenen Eingabe (überschreibt die falsche Eingabe), Lösungszeile unter jedem Feld (kostet Höhe), Haken an jedem Feld (zu voll in Tabellen).

## Bestandsaufnahme Live-CSS (2026-12-10)

Gezählt in `assets/css/*.css` und `aufgaben/runtime/task-render.css` (16 Dateien, rund 17 200 Zeilen; die größte ist `shared.css` mit 6 385 Zeilen).

| Was | Befund | Bedeutung für den Umbau |
|---|---|---|
| Design-Tokens | Vorhanden: `:root` (dunkel) und `html.light` in `shared.css`, rund 265 Variablen, 2 428 `var()`-Nutzungen | Gute Basis: Farben und Flächen lassen sich großteils über die Tokens umstellen. |
| Feste Farbwerte | 126 verschiedene Hexwerte; viele `rgba()` direkt in den Regeln (`shared.css` 315 Stellen, ein Teil davon in den Tokens selbst; `task-render.css` 104) | Muss auf Tokens umgestellt werden, sonst greifen Hintergrund- und Tafel-Wechsel nicht überall. |
| Hell-Modus pro Komponente | 51 Regeln `html.light .xyz` außerhalb der Tokens (meist Datenschutz-Banner, Dashboard, Konto, Rechner) | Zeichen für fehlende Tokens; mit dem dritten Modus (Tafel) würde sich das verdreifachen. |
| Knöpfe | 43 verschiedene Knopf-Klassen (`.lernen-btn`, `.vid-btn`, `.cw-btn`, `.fc-btn`, `.module-action-button`, `.privacy-button` …) | Hauptarbeit: eine Knopf-Komponente mit wenigen Varianten. |
| Radien | 38 verschiedene Werte (999px, 12, 10, 14, 8, 6, 16, 18, 7, 9 …) | Feste Skala mit drei bis vier Stufen. |
| Übergänge, Schatten, Schriftgrößen | 97 verschiedene `transition`, 97 `box-shadow`, 115 `font-size` | Skalen als Tokens festlegen und die Werte darauf abbilden. |
| Effekte | 25-mal `backdrop-filter`, 94 Verläufe | Fallen nach den Gestaltungsregeln großteils weg. |
| Akzentkanten | Rund 10 Regeln mit 3-px-Kante links (u. a. `info-pages.css` 287, `lernen.css` 400, `shared.css` 4547/5317/5378, `warmup.css` 453), dazu `.kpi::after`-Balken | Gezielt ersetzen. Das Arbeitsblatt (Druck) ausgenommen. |
| `!important` | 44 | Beim Vereinheitlichen abbauen. |
| Ein-/Ausblenden per JS | Häufig `.hidden =` / `style.display` (recall.js 27, warmup.js 19, test.js 7, task-render.js 7 …) | Hier entstehen Layoutsprünge. Je Stelle prüfen, ob ein reservierter Slot nötig ist. |
| Fortschritt im Modul | Mindestens fünf eigene Formen: `.cw-phases` (Warm-up), `.test-progress`, `.fc-progress`, `.phase-badge`, `.wl-progress` | Vereinheitlichen, sobald die offene Frage oben entschieden ist. |

Fazit: Die Token-Basis trägt einen schrittweisen Umbau. Aufwändig sind die vielen Einzel-Komponenten (Knöpfe) und die fehlenden Skalen (Radius, Schatten, Schrift, Übergang), nicht die Farben.

## Reihenfolge des Umbaus

1. **Tokens ergänzen:** Skalen für Radius, Abstand, Schrift, Schatten und Übergang; Tokens für Tinte, Richtig und Falsch. Feste Farbwerte auf Tokens umstellen und die `html.light .xyz`-Regeln in Tokens überführen. Danach ist ein dritter Modus (Tafel) nur noch ein weiterer Token-Satz.
2. **Grundbausteine:** eine Knopf-Komponente mit den Varianten Haupt, normal, still und klein, statt 43 Klassen. Dazu Karte ohne Akzentkante, Kopfzeile, Überzeile mit Nummernfeld, Aktionszeile.
3. **Eingabefeld mit Korrektur** (im Training vorgezogen und umgesetzt am 2026-12-12: Tinte, Kasten grün/rot, Lösungsschild, Auge/Mikrofon je Zustand, feste Breite, Prüfzeile als Kartenfuß, Eingaben in der Vier-Felder-Tafel, Tabellen „Linien“; Feldbaustein in `aufgaben/runtime/task-render.css`, Kartenfuß in `cards.css`, Tokens `--ink`/`--font-ink` in `shared.css`. Seitdem auch Verteilungstabelle, Wertetabellen, Tilgungsplan, Matrizen (Felder in Klammern statt a=, b=), Standardbaum mit A und B (HTML, durchgehende Äste, Feld neben dem Ast: aufsteigend darüber, absteigend darunter; gegebene Werte ohne Rahmen nah am Ast, Pfadenden rechts neben dem Knoten; komplexe Bäume bleiben ohne Felder). Offen: Recall/Feynman in Tinte, Test und Recall/Feynman auf den Kartenfuß): eine Komponente für Tinte und Kasten (neutral, richtig, falsch, Lösung), einsetzbar überall in der Aufgabe, auch in SVG-Grafiken (Baumdiagramm) und Tabellen (Vier-Felder-Tafel).
4. **Ruhe beim Klicken:** reservierte Slots für Rückmeldung und Hinweise, und Aufdecken als Baustein mit Platzhalter. Die `hidden`-Stellen in Recall, Warm-up, Test und `task-render.js` umstellen.
5. **Fortschritt im Modul** vereinheitlichen, sobald entschieden.
6. **Bildschirme:** Abschluss im Player, Lernbereichsseite, Rest.

Nach jedem Schritt ist die Plattform in sich stimmig und kann live gehen.
