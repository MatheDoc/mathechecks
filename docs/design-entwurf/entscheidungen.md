# Design-Umbau: Entscheidungen

Stand: 2026-12-10. Sammelt, was aus den Prototypen in `docs/design-entwurf/` übernommen wird. Richtung bis 2026-12-25: Variante „C mit Akzenten“ (`varianten/akzent/`), seitdem siehe „Neue Richtung“. Das bisherige Design bleibt erkennbar und wird reduziert, dazu kommen wenige Akzente aus dem Heft.

Umbau schrittweise im bestehenden System, kein Neubau (Reihenfolge siehe unten).

## Neue Richtung (2026-12-26)

Grundlage für den Umbau ist der letzte Entwurf in `final/` (aus Variante I, „Werkbank Indigo“). Er löst „C mit Akzenten“ ab. Wo ältere Einträge unten widersprechen, gilt dieser Abschnitt. Die früheren Varianten bleiben zum Nachschauen in `neu/` und `varianten/`.

- **Farbton:** Indigo (`data-ton="indigo"`). Gelb hat nur eine Bedeutung: „hier geht es für dich weiter“ (Startseite „Weiter“, Ende des Videos, Empfehlung im Modulabschluss). Grün, Rot und Gelbbraun nur als Rückmeldung.
- **Schülereingaben in normaler Schrift**, keine Handschrift und kein Füllerblau mehr. Gilt auch für Recall, Feynman und Notizen.
- **Breite:** Der Platz des Moduls entscheidet, nicht der Bildschirm. Training, Warm-Up und Feynman ab 700 px zweispaltig; Video, Test und Recall eine zentrierte Spalte (680 px); Skript in Lesebreite. Ein geöffnetes Werkzeug steht ab 700 px neben der Karte, darunter kommt es von unten.
- **Feste Ordnung (2026-12-26):** Checks links, Module oben, Hilfen rechts, Menü immer oben rechts. Nur ein Umbruch bei 1000 px, an dem alles zusammen wechselt (vorher 700, 900 und 1000 px und ein eigener der Modulleiste). Die Modulleiste steht immer unter dem Titel; Skript und Arbeitsblatt gehören dazu, weil sie die Seite wechseln. Oben rechts stehen in jeder Breite Vollbild, Stufe und Menü (⋮), in dieser Reihenfolge: Stufe und Menü bleiben so auf jeder Seite an derselben Stelle, auch wo es kein Vollbild gibt.
- **Höhe sparen (2026-12-28):** Der Modulkopf nennt nur „Check 5“, nicht den Namen; der steht in der Leiste. Unter 1000 px reicht die Karte immer bis zur Werkzeugleiste. Modulleiste und Karte schließen rechts bündig ab.
- **Werkzeuge nie gesperrt (2026-12-28):** Tipps, Beispiel und Notizen gehen in jedem Modul, auch in Test und Recall; ob man hineinschaut, entscheidet man selbst. Der KI-Partner fehlt, wo es ihn nicht gibt, statt grau dazustehen.
- **Checks:** ab 1600 px links ausgeschrieben, darunter als Nummern, unter 1000 px eingeklappt (Knopf oben links).
- **Auswahlfelder im Training:** Der Inhalt entscheidet, nicht die Breite. Genau zwei kurze Möglichkeiten (richtig/falsch, ja/nein) stehen immer offen da und sind direkt anklickbar. Alles andere ist immer ein Feld zum Aufklappen; die Liste liegt über der Seite und verschiebt nichts. Bei kurzer Frage steht das Feld daneben. Die Lösung erscheint als grünes Schild darunter.
- **Test:** Die Antworten stehen immer untereinander, auch auf breiten Bildschirmen, kein 2 × 2. Der Weißraum neben Test, Recall und Video ist gewollt.
- **Modulleiste am Handy:** nur Symbole, allein das aktuelle Modul mit Namen. Die Namen aller Module stehen neben den Symbolen in der Übersicht.
- **Zurückgestellt:** tragendes Bild je Check, neue und bessere Widgets.

Reihenfolge: Farben, Schrift und Knöpfe zentral auf eigenem Branch, dann der Rahmen, dann die Module einzeln (Training zuerst, Übersicht und Startseite zuletzt).

**Stand Umbau (Branch `design-umbau`):** Farben, Schrift (Geist) und Knöpfe sind umgestellt (2026-12-26): Farben in `shared.css` (`:root`, `html.light`), Knöpfe in `knopf.css`. Kein Farbnebel im Hintergrund mehr. Der Rahmen (Leiste, Modulkopf, Modulwahl, Werkzeugleiste) ist neu geschrieben, sein altes CSS gelöscht: `rahmen.css`. Das Training ist umgebaut (2026-12-26): Kartenrahmen aller Module in `cards.css`, Aufgabe in `aufgabe.css`, Felder und Auswahl in `feld.css`/`auswahl.js`; `task-render.css`, Select2 und jQuery sind entfernt. „Kurz“ heißt bei zwei Möglichkeiten: je höchstens 20 sichtbare Zeichen. „Ja“, „Richtig“ und „Wahr“ stehen immer links. Felder und Auswahl stehen immer unter der Frage, nie daneben (2026-12-26). Ein leeres Klappfeld ist immer einzeilig; der Platz für die längste Möglichkeit ist darunter unsichtbar frei. Die Teilaufgabe unter der Maus ist getönt. Der Test ist umgebaut (2026-12-26): `test.css`, Antworten untereinander, links im Kopf „Frage 3 von 10“, vor dem Start kein Kartenfuß. Recall ist umgebaut (2026-12-26): `recall.css`, Frage groß mit Schreibfeld darunter, Auswertung als Liste wie im Test (`.bilanz` in `cards.css`), Lücken zuerst; der Anmeldehinweis steht unter dem Startknopf. Feynman ist umgebaut (2026-12-26): `feynman.css`; Behauptungen in einer zentrierten Spalte (680 px) mit dem Feld unter der Behauptung, nur „Lösungsweg erklären“ zweispaltig wie im Training. Urteil, Hinweis und „Lösung zeigen“ stehen unter dem Feld (kein Auge, kein Lösungsschild); der Hinweis bleibt beim Nachbessern stehen. `ui/freitext-feld.js` ist entfernt. Das Warm-Up ist umgebaut (2026-12-26): `warmup.css` neu; Titel der Karte links im Kopf, ab 700 px links Einleitung und Bild (bleiben stehen), rechts die Schritte, schmal das Bild über den Schritten. Antwortknöpfe gemeinsam mit dem Test (`.antwort` in `cards.css`), „Prüfen“ neben den Feldern und nach der Lösung weg, Zuordnen in zwei Spalten nebeneinander, solange es passt. Der Pfeil „weiter unten geht es weiter“ steht über dem Kartenfuß, auch auf Handy und halbem Bildschirm. Das Video ist umgebaut (2026-12-26): `video.css` neu; im Kopf „Auf YouTube“, kein Kartenfuß (2026-12-27: jedes Modul hat einen Kopf, einen Fuß nur, wo es etwas zu tun gibt). Auf halbem Bildschirm ist das ganze Video ohne Scrollen zu sehen; auf kleinen Handys rückt es beim Abspielen ins Bild. Das Skript ist umgebaut (2026-12-26): `skript.css` (Text, Beispiele) und `widgets.css` (Widgets, Diagramme), der alte Teil in `shared.css` ist gelöscht. Ein Blatt mit Text in Lesebreite (43rem), Widgets bis 60rem; unter jedem Beispiel „Zum Training“. Tabellen sind so breit wie ihr Inhalt und brechen um, bevor sie scrollen. Regler und Knöpfe der Widgets sind fingergroß; die Widgets selbst sind inhaltlich unverändert. Die Werkzeug-Spalte ist umgebaut (2026-12-26): `calculator.css` neu, Kopf und Lage in `rahmen.css`, übrige Werkzeuge in `tool-rail.css`. Ab 1000 px eine Karte wie die Aufgabe, die Werkzeugleiste besteht aus einzelnen Knöpfen ohne Trennlinie, wie im Entwurf. Der Modulkopf geht über Inhalt und Werkzeuge; Karte, Spalte und Leiste beginnen auf gleicher Höhe. Unter 700 px Breite oder 520 px Höhe scrollt der Kopf mit dem Inhalt (`mcKopf` in `module/kopf.html`). Anzeige des Rechners dunkel wie die Leiste, Ergebnis unter der Eingabe. Die Eingabehilfen bleiben ein Menü statt der Reiter im Entwurf: Sechs Namen passen nicht nebeneinander in die schmale Spalte.

**Spielhalle und Planspiele** (2026-12-27): keine klebende Leiste mehr. Ein Klick auf eine Kachel öffnet ein Fenster (`.sh-fenster`): Bild, kurze Info, unten immer sichtbar „Spielen“, auf dem Handy von unten über die ganze Breite. In der Spielhalle steht dort auch der Stoff, die Liste erst auf „Ändern“. Kacheln sind weiße Karten wie in den Modulen, Gewähltes trägt die Systemfarbe.

**Übersicht je Lernbereich und Meine Checks** (2026-12-27): Aufbau bleibt (Checks als Zeilen, Module in festen Spalten), jetzt auf weißen Karten wie in den Modulen. Kopfzeile mit den Modulnamen bleibt beim Scrollen oben stehen. Auf schmalen Seiten ist die Einleitung auf zwei Zeilen gekürzt („Mehr lesen“), damit die Checks schnell in Sicht sind. In Meine Checks stehen Name, Knöpfe und Fortschritt auf einer Karte; die nur geplanten Formate sind nicht mehr als Kacheln zu sehen, sie kommen dazu, sobald es sie gibt. „Bearbeiten“ öffnet dasselbe Fenster wie in der Spielhalle.

**Gemeinsamer Rahmen der Seiten außerhalb der Module:** `seite.css` mit `.seite` (Breite, Rand) und `.seitenkopf` (Überschrift, ein Satz). Was antippbar ist oder zusammengehört, liegt auf einer weißen Karte mit 12 px Radius. Kleine Titel in normaler Schreibweise, keine Versalien.

**Lernbereiche und Konto** (2026-12-27): Lernbereiche als flache Kacheln mit Bild links, Name und Zahl der Checks, damit alle Lernbereiche schnell zu überblicken sind. Konto als schmale Spalte: Anmelden und Registrieren auf einer Karte mit Umschalter, angemeldet je Anliegen eine Karte, „Konto löschen“ zugeklappt. Rückmeldungen stehen immer an derselben Stelle unter dem Seitenkopf und richten sich an Lernende, nicht an Entwickler. Felder mit Beschriftung darüber: `.feld` in `seite.css`. Die alten Klassen `.bento`, `.card`, `.btn-primary`, `.btn-ghost`, `.mat-card` sind gelöscht.

**Infoseiten** (2026-12-27): Konzept, Über mich, Impressum und Datenschutz nutzen das Layout `info` (`_layouts/info.html`): derselbe Seitenkopf wie überall, der Text in Lesebreite auf einer weißen Karte, keine farbigen Kanten. Texte unverändert. Auf der Kontoseite steht der Hinweis zu Mindestalter und Datenschutz in beiden Ansichten unter dem Google-Knopf, weil auch die erste Anmeldung mit Google ein Konto anlegt.

**Übernahme nach main** (2026-12-27): Das neue Design ist vollständig übernommen. Die Startseite hat vorerst nur die neue Optik, Aufbau und Inhalt sind unverändert; ihre Überarbeitung folgt zusammen mit den Lernformaten. Der Text der Konzeptseite wird gesondert inhaltlich überarbeitet.

**Rahmen auf allen Seiten gleich** (2026-12-27): Links steht, wohin es geht, oben rechts alles zu Person und Einstellungen, rechts am Rand die Hilfen zur Aufgabe (nur Modulseiten). Die Leiste ist auch außerhalb der Module einklappbar und zeigt alle Gebiete zum Aufklappen. Taschenrechner und Blatt stehen dort im Menü „…“; ein Stift für die Seite selbst fehlt bewusst, weil es kaum etwas zu markieren gibt. Gäste sehen „Anmelden“ als Knopf.

**Startseite** (2026-12-28, Entwurf in `startseite/`): erst das Thema, dann die Lage. Ein Suchfeld über alle Lernbereiche und Checks, danach vier Antworten: „Ich verstehe es noch nicht“ (Video, sonst Warm-Up, sonst Skript), „Ich will üben“ (Training), „Ich will mich prüfen“ (Test), „Ich will eine Herausforderung“ (Spielhalle mit dem Thema als Stoff; bleibt auch, damit man merkt, dass es Spiele gibt). Bei einem ganzen Thema klappen die ersten drei die Liste der Checks auf. Keine Kacheln für Bereiche mehr, die stehen in der Leiste. Darüber steht nur die Begrüßung, damit sie direkt in „Wobei brauchst du Hilfe?“ übergeht: Angemeldete mit Namen und ab zwei Tagen mit Streak, Gäste ohne Namen, sonst nichts. Begrüßungen sind nie Fragen; sie wechseln täglich und nach Tageszeit (Vorrat `GRUSS` in `start.js`). „Weiter“ (zuletzt geöffnete Stelle, im Browser gemerkt) steht auf Meine Checks. Eine Musterklausur wird erst angeboten, wenn es sie gibt. Am Ende eines Videos führt ein Knopf zum Warm-Up, ohne Warm-Up zum Training.

**Helle Leiste** (2026-12-28): Die Leiste ist im Hellmodus blasses Indigo mit dunkler Schrift, der gewählte Eintrag steht auf Weiß; vorher war sie dunkles Indigo und zog aufgeklappt den Blick von der Aufgabe weg. Kräftiges Indigo bleibt für Knöpfe und die Auswahl. Der Dunkelmodus ist unverändert. Statt rund acht fast gleicher heller Blautöne gibt es zwei: `#e0e5ff` (Leiste und Hervorhebung auf Weiß) und `#ced6fa` (Überfahren auf Grau und in der Leiste, gewähltes Modul und geöffnetes Werkzeug mit Schrift in Indigo statt voller Indigofläche).

**Bilder der Lernbereiche** (2026-12-28): schlichte Linienbilder in der Akzentfarbe aus dem Entwurf `final/bilder.js` statt der bunten Zeichnungen (jetzt in `bilder-alt/`). Hell ist der Standard, dunkel nur auf eigene Wahl. Startseite für Gäste und Angemeldete mit denselben Abständen, nur der Name in der Begrüßung und der Streak kommen dazu.

**Oben links** (2026-12-28): Die Stelle hat überall dieselbe Aufgabe, die Leiste ein- und auszuklappen: ein Symbol der Leiste mit Pfeil, der sich beim Umschalten dreht (statt des Hamburger-Symbols), daneben „MatheChecks“ als Link zur Startseite. Das Logo und die Zeile „Menü“ bzw. „Checks“ entfallen, schmal stehen rechts nur noch Stufe bzw. „Anmelden“ und „…“. Die zwei Seitenarten bleiben: im Modul links die Checks, sonst die Wege. Im Modulkopf steht nur „Check 2“ als Text; ein zweiter Knopf für die Liste war doppelt und nahm dem Lernbereich Platz. Auf der Startseite stehen Überschriften und Beispiele mittig. Eingeklappt zeigt die Leiste nur Nummern bzw. Symbole ohne Beschriftung, überall gleich breit, und beim Umschalten bleiben Knopf, Nummern und Symbole genau stehen. Alle Menüs färben beim Überfahren hellblau (`--accent-soft`).

**Vorgehen beim Umbau:** Teil für Teil ersetzen statt überschreiben. Ein Teil ist erst fertig, wenn sein altes CSS gelöscht ist. `shared.css` löst sich dabei auf, jeder Teil bekommt eine eigene Datei. Die Logik (Aufgaben, Auswertung, Fortschritt) bleibt.

**Vor dem Zusammenführen mit `main`:** die Versionsnummern `?v=…` aller geänderten CSS-Dateien einmal hochsetzen (auch `page_css` in den `warmup.md` und `video.md` der Lernbereiche), sonst zeigen Browser alte Farben. Erst am Schluss, damit parallel bearbeitete Inhaltsdateien nicht unnötig kollidieren.

## Entschieden

### Eingaben und Rückmeldung

- **Eingaben sitzen dort, wo der Wert hingehört,** nicht pauschal als Antwortzeile unter der Frage. Also im Punkt $H(\_\,|\,\_)$, an den Ästen eines Baumdiagramms, in den Feldern einer Vier-Felder-Tafel, in einer Wertetabelle.
- **Schülereingaben in Tinte:** Handschrift (Caveat), Füllerblau. Das gilt auch für frei geschriebenen Text (Recall, Feynman, Notizen). Auswahlantworten (Test) bekommen kein Kreuz, sondern werden beim Antippen als Fläche markiert (2026-12-12).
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
- **Keine Modulfarben in den Lernmodulen (2026-12-12):** Training, Warm-Up, Test, Recall, Feynman haben eine flache Karte ohne Verlauf, Glas und Oberkante, Überzeile und Titel neutral. Hauptknöpfe einheitlich in `--accent`. Modulwähler, Dashboard und übrige Module folgen beim CSS-Abbau.
- **Knopf-Baustein (2026-12-12):** `.knopf` in `assets/css/knopf.css` mit `--haupt` und `--still`; zuerst im Kartenfuß von Training und Warm-Up.
- **Fortschritt im Modul im Kartenkopf (2026-12-12, Richtung):** rechts im Kopf, keine eigene Zeile, je Modul eigene Form in einer Bildsprache: Test Kreise je Frage (grün/rot), Warm-Up und Recall Phasennamen als Text, Feynman Kreise je Teilfrage (grün/gelb/rot). Phasenkarten und Häkchenleiste im Warm-Up entfallen.
- **Countdown getrennt vom Fortschritt (2026-12-12):** Recall-Wartezeit füllt den gesperrten Hauptknopf; Test-Zeit als sich leerender Ring um den Kreis der aktuellen Frage.
- **Test (2026-12-12, umgesetzt):** Antwort antippen markiert sie (Fläche in der Systemfarbe, kein Kästchen, kein Kreuz), werten erst mit „Antworten“; ein Hauptknopf im Kartenfuß am selben Platz (Start → Antworten → Nächste Frage → Zur Auswertung → Neuer Durchlauf), links „Überspringen“ nur bei offener Frage. Kreise je Frage im Kopf (grün/rot), der aktive mit Zeitring (20 s, ohne Folge). Rückmeldezeile mit reservierter Höhe. Inhalt in zentrierter Spalte (720 px).
- **Warm-Up (2026-12-12, umgesetzt):** Phasen als Text im Kopf, Unterstreichung anteilig gefüllt statt Zähler; keine Häkchenleiste; Eingaben als Feldbaustein des Trainings; Aufdecken an Ort und Stelle (gestrichelter Platzhalter in Inhaltsgröße); Grafiken ohne Kasten; „Zurück“ als stiller Knopf.
- **Teilweise richtig = Gelb (2026-12-12):** dritter Feldzustand für Recall und Feynman.
- **Test und Recall schmaler (2026-12-12):** Inhalt in zentrierter Spalte (etwa 720 px) innerhalb der einheitlichen Karte.
- **Alles Wiederkehrende ist zentral definiert und überall gleich:** Knöpfe (Haupt, normal, still, klein), Abstände, Radien, Hover, Fokus, Übergänge, Schriftgrößen. Keine modulspezifischen Varianten derselben Sache.

## Offen

- **Hintergrund hell:** Grau (wie bisher), Warm oder ein Hauch Lila. Umschaltbar in `varianten/akzent/`.
- **Kartenoptik:** eine Fläche je Bildschirm oder Inhalt direkt auf dem Hintergrund mit Trennlinien. Ebenfalls umschaltbar.
- **Dunkelmodus:** neutral wie bisher, Tafelgrün, oder beides als Wahl.
- **Recall: erst abfragen (2026-12-25), ersetzt den Ablauf im nächsten Punkt:** Start → Fragen einzeln → „Mit KI auswerten“ → Lösungen zu den Lücken → „Lücken abfragen“ → „Zum Abschluss“. Kopf: Phasen Abfragen, Lücken. Einzelheiten: `docs/plattform/quoten.md`, „Recall-Quote“.
- **Recall umgesetzt (2026-12-12):** Ein Hauptknopf im Fuß am selben Platz: Start → „Jetzt abfragen“ (frei, sobald alle Tipps eingeblendet sind) → „Auswerten“. Kopf: Phasen Einprägen, Abfragen. Die Kompetenz steht nur auf der Startseite; danach direkt „Präg dir die Tipps ein.“ (Nutzer: freies Erinnern vorab wirkte verloren). Tipps als Boxen ohne Aufzählungszeichen und ohne Rand, hinterlegt wie die Erklärung im Warm-Up (`--akzent-flaeche`, 2026-12-13), Stichwörter (Cues) in der Systemfarbe. Abfrage im Feldbaustein: Tintenfeld über die volle Spaltenbreite, Mikrofon, nach der Auswertung grün/gelb (teilweise)/rot, bei Falsch das Auge, Lösung als Schild; die KI-Begründung steht in einer Zeile mit reserviertem Platz darunter. Ohne Konto oder am Tageslimit bleiben die Felder beschreibbar (Abweichung vom früheren Gate, das die Felder ersetzte): Hinweis im Fuß, „Auswerten“ gesperrt, links „Lösungen zeigen“ (nur zum Vergleichen, ohne Wertung); im Player schließt der Hauptknopf den Recall ab.
- **Feynman umgesetzt (2026-12-12):** Erklärfelder im Freitextbaustein (`ui/freitext-feld.js`, gemeinsam mit Recall): Tinte, Mikrofon, nach der Auswertung grün/gelb/rot, bei Gelb und Rot das Auge mit der Musterlösung als Schild (die Teilfrage zählt dann 0), KI-Begründung in der reservierten Zeile darunter. Kopf ohne Fortschrittsanzeige: die Felder zeigen auf einen Blick, was richtig ist (Kreise je Frage nur im Test). Fuß: links ein Hinweis zur Zeit (ohne Konto der Anmeldehinweis), rechts „Auswerten“. Den Auftrag für eine eigene KI gibt es seit 2026-12-13 wie im Training über die Werkzeugleiste (KI-Hilfe). Auf schmalen Karten steht der Hinweis als eigene Zeile über den Knöpfen (alle Module).
- **Feynman mit Behauptungen als Einstieg (2026-12-25):** zwei falsche Behauptungen, je Zeile links die Behauptung auf der hinterlegten Fläche, rechts das Erklärfeld. „Lösungsweg erklären“ bleibt als zweite Aktivität, Wechsel seit 2026-12-26 über einen Umschalter im Kartenkopf (vorher im Fuß) und im Abschluss. Eine gute Erklärung zeigt die Auflösung zum Vergleichen.
- **Start und Knöpfe vereinheitlicht (2026-12-15):** Eine Startseite gibt es nur, wo mit dem Start etwas läuft (Test, Recall): nur ein Startknopf mittig in der Karte, keine Kompetenz, keine Erklärung. Alle anderen Module beginnen direkt. Ohne KI-Zugang steht der Anmelde- bzw. Limit-Hinweis in Recall und Feynman von Anfang an im Fuß. Knöpfe: zur Feedback-Seite „Auswerten“ (Test) bzw. „Mit KI auswerten“ (Recall, Feynman; das Auslösen ist die Einwilligung), zur Abschlusskarte überall „Zum Abschluss →“, auch ohne KI-Auswertung.
- **Hinterlegte Fläche (2026-12-13):** eine Fläche in der Systemfarbe ohne Rand (`--akzent-flaeche` an `.check-card`) für die Erklärung im Warm-Up, die Recall-Tipps und in Trainings- und Feynman-Aufgaben die ganze linke Spalte (Einleitung und Darstellung auf einer Fläche).
- **Zwei Spalten auch mit Eingaben in der Darstellung (2026-12-13):** links Thema (Einleitung, Tabelle, Baum), rechts die Teilfragen. Die linke Spalte ist mindestens halb so breit und so breit wie die Darstellung; bleiben rechts keine 300 px, steht die Aufgabe einspaltig (`task-render.js`, `task--gestapelt`).
- **Kartenabstand (2026-12-13):** Die Karte hat ringsum denselben Abstand zum Rand (`--stage-gap`, 12 px), in Bibliothek und Player.
- **Kartentitel in der Systemfarbe (2026-12-12):** Titel, Modulart und Nummer („Recall 01“, „Aufgabe 02“ …) im Kartenkopf sind in allen Karten `var(--accent)`. Teilfragen im Training: leichter Hover in blasser Systemfarbe (Rand 35 %, Fläche 6 %, wie die gewählte Antwort im Test); die bearbeitete Teilfrage hat über `:focus-within` einen etwas kräftigeren Rand.
- **Eingabefokus einheitlich (2026-12-12):** Jedes Feld des Feldbausteins (Training, Warm-Up, Recall, Feynman) zeigt beim Fokus Rand und Schein in der Systemfarbe; die frühere Variable `--field-accent` (Training: Textfarbe, Warm-Up: festes Blau) entfällt.
- **Ende eines Moduls einheitlich (2026-12-12, Nutzer):** Heute endet der Test mit „Neuer Durchlauf“, das Training mit ausgegrautem „Prüfen“, das Warm-Up mit „Weiter“ ausgeblendet. Am Ende der Angleichung ein gleiches Verhalten für alle Module festlegen (Hauptknopf im Fuß, Abschluss-Popup, Player-Übergang).
- **Fortschritt innerhalb eines Moduls einheitlich gestalten?** Heute gibt es verschiedene Formen: Phasen im Warm-up (Idee, Zuschauen, Mitmachen), Phasen im Recall (Erinnern, Aufschreiben, Auswertung), Fragen im Test, Aufgaben im Training, Karten bei Karteikarten. Denkbar ist eine Komponente „Schrittleiste“ mit zwei Spielarten:
  - benannte Phasen (Warm-up, Recall, Feynman);
  - gezählte Einheiten (Test, Training, Karteikarten).
  
  Im Player muss sie sich mit den Schritt-Streifen der Player-Zeile vertragen.
- **Handschrift im Abschluss** (Lehrer-Notiz „72 % → 85 %“, eingekringeltes „+13“): Ist das außer der Tinte die einzige weitere Handschrift-Stelle, oder fällt sie weg?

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
