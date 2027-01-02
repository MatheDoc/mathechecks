# Arbeitsblatt (`arbeitsblatt`)

## Dokumentstatus

Stand 2026-12-17 (eingearbeitet: Rückmeldung des Fachautors zu den Prototypen vom 2026-12-10, Auswertung der Prüfberichte vom 2026-12-14). Das Arbeitsblatt ist seit 2026-12-13 ein **Modul** (Dokument zu einem Check, Spalte der Übersicht), kein Lernformat (`plattform/lernformate.md`, „Module statt Formate zu einem Check“). Regeldokument des Moduls; Prüfberichte in `arbeitsblatt/pruefberichte/`. Abschnitt **Offene Fragen** ist Diskussionsgrundlage, nicht entschieden.

Begonnen mit sechs Prototypen (2026-12-08); inzwischen 16 Blätter in 13 Lernbereichen, nach dem Gerüst unten, verlinkt in der Spalte „Arbeitsblatt“ der Übersicht (siehe **Umsetzung**).

## Zweck

Ein druckfertiges Arbeitsblatt zu genau einem Check für den analogen Unterricht. Die Lehrkraft teilt es aus und entscheidet selbst, ob sie das Lösungsblatt mitgibt.

| Angabe | Festlegung |
|---|---|
| Lernziel | Den Check im Unterricht erarbeiten und üben, ohne Gerät |
| Auswahl | Genau ein Check |
| Nutzer | Lehrkraft (verteilt), Lernende (bearbeiten auf Papier) |
| Umfang | Keine formale Grenze; reichhaltigere Checks ergeben längere Blätter |
| Lösungen | Getrenntes Lösungsblatt und Lösungen direkt bei den Aufgaben, beides beim Drucken einzeln zuschaltbar |
| Ausgabe | A4, druckfertig; Satzqualität ist Ziel („sehr sauber gesetzt“), Start pragmatisch über Druck-CSS |

## Didaktische Grundlage

Was ein gutes Arbeitsblatt ausmacht (Diskussion 2026-12-07), als Maßstab für alle Bausteine:

- **Ein Ziel:** Alles dient der Kompetenz des Checks; das Lernziel steht oben.
- **Erkennbarer Ablauf:** anknüpfen → erarbeiten → üben → kontrollieren.
- **Ein rundes Gesamtkunstwerk** (oberstes Ziel, 2026-12-10): Jeder Inhalt steht einmal an der Stelle, an der er wirkt. Nichts erscheint zweimal fast gleich nacheinander (Infotext und Überblick, zwei hinführende Aufgaben mit derselben Frage, Szenario und Infotext).
- **Das Blatt als Ganzes** (2026-12-14): Ziel ist ein in sich stimmiges, didaktisch optimiertes Blatt. Das Entscheidende steht auf den Punkt, Kleinkram tritt zurück; pragmatische Lösungen sind besser als Vollständigkeit. Dazu gehören:
  - **Abdeckung:** Jeder Teil des Lernziels wird geübt (auch selbstständig, nicht nur gelenkt) und im Abschlusscheck abgefragt; die zentrale Fehlvorstellung des Blatts kommt im Abschlusscheck vor.
  - **Nichts verraten:** Keine Vorgabe, keine spätere Zeile, kein Infotext und kein Szenario nimmt die Antwort einer Frage vorweg (Gegenbeispiele: Antwortzeile „Das Produkt ist definiert und hat die Dimension ___“ unter „Prüfe, ob definiert“; die nächste Matrix einer Lückenrechnung zeigt die Lücken der vorigen; der Infotext rechnet das Beispiel, das danach als Trainingsaufgabe kommt; der Überblick nennt den Fehler aus „Fehler finden“ wörtlich).
  - **Konsistenz:** Notation, Bezeichner, Begriffe, Rundung und Zahlformat sind auf dem ganzen Blatt gleich, ausgerichtet am Musterbeispiel. Ein Buchstabe hat nur eine Rolle (nicht $A$ im Szenario für die zweite und im Überblick für die erste Stufe; Antwortlabels A–D nicht gleich Knotennamen; $n$ nicht zugleich Gesamt- und Restlaufzeit). Ziel ist Konsistenz im ganzen System: Kleinere Abweichungen, auch in Quellen (Beispiel, Test, Export), behebt die KI selbst und nennt sie in der Übergabe.
  - **Länge:** Das Blatt darf nicht zu lang werden (Richtwert 6–8 Seiten ohne Lösungen). Leerraum durch geschlossen umbrechende Aufgaben ist in Ordnung; ein langes Blatt wird am Inhalt gekürzt (Teilaufgaben, Zahl der Trainingsaufgaben, Doppelungen), nicht am Schreibraum: Der Schreibraum folgt immer der Tabelle unten, auch wenn das eine Seite kostet (Rückmeldung 2026-12-17). Braucht ein umfangreicher Check mehr als 8 Seiten, ist das in Ordnung; ab 9 Seiten ist die zehnte gleichwertig, denn die Blätter werden doppelseitig gedruckt.
- **Jede Aufgabe für sich lösbar** (Rückmeldung 2026-12-12): Wer nur die Aufgabe liest, kann sie bearbeiten. Sie nennt selbst, womit sie arbeitet: Funktion mit Term, Bedeutung der Variablen und Einheiten, nötige Umrechnungen (z. B. 1 ME = 1 000 Stück), auch wenn das alles schon im Szenario steht; ein Kurzverweis wie „zur Spielkonsole“ oder „aus dem Szenario“ genügt nicht. Kein Bezug auf frühere Aufgaben des Blatts („wie in Aufgabe 3“). Teilaufgaben derselben Aufgabe dürfen aufeinander aufbauen. **Aufgaben zum Szenario knüpfen sprachlich daran an** (Rückmeldung 2026-12-15): bestimmter Artikel bzw. Name statt neuer Einführung („Der monatliche Absatz der Spielkonsole wird beschrieben durch …“, nicht „… einer Spielkonsole …“); die Angaben (Term, Variablen, Einheiten) bleiben trotzdem vollständig. Aufgaben aus dem Bestand (Training, Fehler finden) mit eigenem Kontext sind davon nicht betroffen. Ausnahme: Die Verständnisfrage (5) steht direkt unter dem Szenario und darf sich auf dessen Graphen beziehen.
- **Schnell ins Arbeiten** (Rückmeldung 2026-12-10): Vor dem Musterbeispiel nur, was zum Verstehen nötig ist; keine Begründungsaufträge, an denen sich die Stunde aufhält. Die Zeit gehört dem selbstständigen Üben.
- **Steigende Schwierigkeit** (bestätigt nach der Erprobung, 2026-12-10): leichte Verständnis- bzw. Orientierungsfrage zu Beginn (ähnlich der Idee im Warm-Up), dann das Musterbeispiel, dann Aufgaben mit Hilfen (ähnlich dem Mitmachen im Warm-Up), dann eine klassische Aufgabe ohne Hilfe, zum Abschluss Fehler finden und Sternchenaufgabe.
- **Kognitive Aktivierung statt Beschäftigung:** begründen, Fehler finden, Darstellungen wechseln (Graph ↔ Rechnung ↔ Sprache), Vermutungen prüfen. Keine Lückentexte, die man durch Abschreiben aus dem Text darüber füllt.
- **Lösungsbeispiel mit Fading:** vollständig gelöst (Musterbeispiel) → teilweise gelöst → selbst gelöst (Trainingsaufgabe).
- **Abwechslungsreiche Aufgaben**, keine Reihen gleicher Aufgaben; Operatoren wie im Abitur.
- **Differenzierung:** Grundanforderung für alle, Sternchenaufgabe für Schnelle.
- **Selbstkontrolle:** Lösungsblatt und Ankreuzfragen (Abschlusscheck).
- **Gestaltung:** wenig Text, klare Aufträge, Schreibraum (Karo) dort, wo gerechnet wird, wiederkehrende Elemente sehen auf allen Blättern gleich aus (Szenario grau hinterlegt, Überblick mit Rahmen, Musterbeispiel blau gerahmt, Fehler finden gestrichelt gerahmt, Aufgaben mit dünner Linie über dem Aufgabenkopf, dieselbe Linie zwischen Verständnisfrage und Infotext; keine Linie zwischen grauem Kasten und Verständnisfrage, weil beide zusammengehören). Musterbeispiel und Fehler finden sehen bewusst verschieden aus, damit sofort erkennbar ist, was richtig und was fehlerhaft ist. Keine Emojis oder Häkchen, auch wenn das Skript sie verwendet. Tabellen sind überall zentriert (Aufgaben, Musterbeispiel, Fehler finden, Lösungsblatt), ihre Zellen vertikal mittig (2026-12-17).

## Gerüst

Jedes Arbeitsblatt hat denselben Aufbau. Bausteine sind entweder **deterministisch** (aus vorhandenen Daten, ohne Autor) oder **KI-Stellen** (einmal je Check von KI nach den Regeln unten erzeugt, durchgesehen, im Repo abgelegt). Optionale Bausteine entfallen ohne Lücke.

| # | Baustein | Art | Quelle |
|---|---|---|---|
| 1 | Kopf: Lernbereich, Check-Nummer, Name, Datum | deterministisch | `checks.json` |
| 2 | Titel des Checks | deterministisch | Front Matter der Quelldatei (`title`) |
| 3 | Lernziel („Ich kann …“) | deterministisch | `checks.json` |
| 4 | Szenario oder Einstieg | KI-Stelle | Skript-Einführung, Quelldatei |
| 5 | Verständnisfrage | KI-Stelle | Quelldatei |
| 6 | Infotext, ggf. mit Graph | KI-Stelle | verdichtet aus dem Check-Abschnitt des Skripts |
| 6a | Erarbeitungsaufgabe (optional, z. B. Druckvariante eines Widgets) | KI-Stelle | Quelldatei |
| 6b | Überblick | KI-Stelle | Tipps in `checks.json`, Check-Abschnitt des Skripts |
| 7 | Musterbeispiel | deterministisch | `beispiele/<NN>-<sammlung>.md` |
| 8 | Hinführende Aufgaben (1–3) | KI-Stelle | Quelldatei |
| 9 | Trainingsaufgabe | deterministisch | Aufgaben-Export |
| 10 | Fehler finden | deterministisch (Inhalt einmal KI-erstellt) | `fehlerloesungen/<NN>-<sammlung>.md` |
| 11 | Sternchenaufgabe | KI-Stelle | Quelldatei |
| 12 | Abschlusscheck (5 Fragen) | deterministisch | Test |
| – | Lösungsblatt | deterministisch | gesammelt aus allen Bausteinen |

Grundsatz der Reihenfolge: Input (Infotext, Erarbeitung, Überblick) steht vor dem Musterbeispiel. Nach dem Musterbeispiel folgt kein größerer Input mehr, nur Üben und Anwenden. Einen Merkkasten am Ende gibt es nicht mehr (entschieden 2026-12-10): Er wiederholte, was vorne stand; das Wesentliche steht jetzt früh im Überblick.

Zwischenüberschriften: Vor dem Musterbeispiel steht nur die Überschrift „Überblick“ (6b). Infotext und Erarbeitung haben keine eigene Überschrift; eine Abschnittsüberschrift des Skripts („Kennzahlen berechnen“, „Zinseszins“) wird nicht übernommen, Titel und Lernziel sagen schon, worum es geht.

Der Titel steht in der Quelldatei, weil `Schlagwort` für Dateinamen und Videotitel gekürzt sein darf (z. B. „Angebots- und Nachfrageübersch.“).

## Regeln je Baustein

### Szenario oder Einstieg (4)

- Das Blatt ist ein für sich verständliches Material und beginnt nie unvermittelt mit einer Aufgabe. Baustein 4 holt den Lernenden ab: ein Szenario oder, bei innermathematischen Checks (z. B. Gauß-Algorithmus, Zinseszinsformel umstellen), ein **Einstieg** im selben Kasten.
- **Steht für sich:** Wer das Blatt ohne Vorwissen aus dem Unterricht aufschlägt, weiß nach dem Kasten, worum es geht.
- Einstieg: 3–5 Sätze. Worum geht es, woran knüpft das Blatt an (Begriff und Verfahren aus früheren Checks, gern an einem kleinen Beispiel aus dem Skript), um welche Größen bzw. Begriffe es geht. Kein Stoff des Checks selbst. Keine Ankündigung „Auf diesem Blatt lernst du …“ (schwach, das sagt das Lernziel); stattdessen die beteiligten Größen nennen.
- Abkürzungen und Symbole werden bei der ersten Verwendung auf dem Blatt eingeführt („lineares Gleichungssystem (kurz LGS)“), auch wenn das Skript sie früher einführt.
- Ein Szenario-Kasten beginnt mit **Szenario.**, ohne Namen dahinter (nicht „Szenario: Spielkonsole.“); den Kontext nennt der erste Satz (Rückmeldung 2026-12-15).
- Mit Szenario: Kontext, Funktionen bzw. Größen und deren Bedeutung, knapp (Kasten, höchstens eine kleine Tabelle). Grundlage ist das Leitszenario der Skript-Einführung. Im ersten Check eines Lernbereichs etwas ausführlicher: auch das Modell in einem Satz (z. B. dass Angebots- und Nachfragefunktion das Verhalten von Anbietern und Käufern beschreiben). Bei Stochastik-Themen wie Hypothesentests kurz die Situation des Verfahrens (Nullhypothese, Gegenhypothese, Stichprobe).
- Baut der Check auf ein zentrales Diagramm früherer Checks auf (z. B. Kosten, Erlös, Gewinn mit ihren Kennzahlen), darf das Szenario es wiederholen, damit die Größen auf einen Blick klar sind.
- Verrät keine Antwort der Verständnisfrage (Gegenbeispiel: „Nach 8 Monaten erreicht der Absatz sein Maximum“ über der Prüfaussage zum Maximum).
- Zweck: den Lernenden abholen, damit klar ist, worum es geht (Kontext, Größen). Das gilt auch, wenn das Musterbeispiel mit den Zahlen des Leitszenarios rechnet. Keine Leitfrage am Ende, die das Blatt nicht gleich danach beantwortet; eine Frage gehört in die Verständnisfrage (5).
- **Keine Ergebnisse, die der Check oder sein Musterbeispiel erst berechnet oder herleitet**, auch keine Entscheidungsregel, wenn der Check sie herleitet (Gegenbeispiel: „kommen mindestens 8 von 50 zu spät, wird … angenommen“ im Check „Entscheidungsregel herleiten“). Was ein Check aus früheren Checks voraussetzt, nennt das Szenario des Checks als Kontrollwert („Zur Kontrolle: Im Marktgleichgewicht werden 2 000 Helme zu je 120 € verkauft.“), wie im Abitur. Deshalb steht das Szenario je Check in der Quelldatei; ein gemeinsamer Text je Lernbereich darf eingebunden und ergänzt werden.

### Verständnisfrage (5)

- **Gehört zum Szenario bzw. Einstieg** (Rückmeldung 2026-12-12): Sie steht direkt unter dem grauen Kasten, ohne Trennlinie, und darf sich auf dessen Graphen und Funktionen beziehen. Zweck: das Szenario verstehen (Bedeutung der Größen, Verlauf, Einheiten) und/oder benötigtes Vorwissen reaktivieren, bevor der Infotext kommt.
- **Schnell und zügig lösbar**, im Format frei: Ankreuzen, Zuordnen, Ablesen, eine Mini-Rechnung (z. B. einen Funktionswert berechnen und deuten), Vermutung („Was vermutest du …?“), Einschätzung oder Prüfaussage („Stimmt das?“). Sie wird oft mündlich im Unterricht besprochen.
- **Darf mehr als ein Kreuz sein** (Rückmeldung 2026-12-12): gern mehrere kurze Teile oder Aussagen (z. B. drei bis fünf Prüfaussagen oder eine kleine Zuordnung), solange jeder Teil schnell geht. Die bisherigen Blätter mit nur einer Ankreuzfrage sind eher zu knapp.
- **Faustregel Umfang** (Rückmeldung 2026-12-12): Grauer Kasten und Verständnisfrage füllen zusammen etwa die erste Seite (Vorbild Produktlebenszyklus 05). Das ist eine Orientierung, keine Pflicht: Bei einem kurzen Szenario oder Einstieg darf auch die Verständnisfrage kurz bleiben und der Infotext noch auf Seite 1 beginnen.
- **Keine Begründungsaufgabe** dazu (Rückmeldung 2026-12-10): Längere Begründungen oder Texte halten auf, und die Begründung ist oft schwerer als die Frage. Die Auflösung steht im Lösungsblatt.
- **Ohne Bild beantwortbar**, das auf dem Blatt noch nicht steht (Gegenbeispiel: „Ein Helm kostet 300 €. Was vermutest du?“ vor jedem Graphen). Gut sind Fragen zum Verlauf oder zur Bedeutung der gegebenen Funktionen („Was bedeutet $p_N(1\,000)=240$?“); den Verlauf darf dann die Frage statt des Szenarios behandeln.
- **Darf wiederholen:** Braucht der Check Vorkenntnisse, reaktiviert die Frage sie niedrigschwellig, gern als Zuordnung (Nullstelle ↔ $f(x)=0$, Maximalstelle ↔ $f'(x)=0$ und $f^{\prime\prime}(x)<0$, Wendestelle ↔ …).
- Eher allgemein zum Kern des Checks als ein Spezialfall (Beispiel Kennzahlen berechnen: am Bild der Gewinnfunktion, wann $G(x)=0$ und wann $G'(x)=0$ gesucht ist, statt einer Einzelfrage zum Erlös).
- Wird im Infotext oder im Musterbeispiel aufgelöst, aber nicht als wörtliche Antwort direkt darunter (2026-12-14): Der Infotext erklärt den Zusammenhang, die Antwort selbst steht im Lösungsblatt. Quelle sind oft die Denkanstöße und Prüfaussagen des Skripts.
- Leicht und ohne Stoff des Checks beantwortbar: mit Alltagswissen, dem Szenario oder Inhalten früherer Checks. Sie setzt keine Begriffe voraus, die erst der Infotext einführt (Gegenbeispiel: „Wo liegt die Gewinnschwelle?“ vor der Vorstellung der Kennzahlen).

### Infotext (6)

- 3–6 Sätze, verdichtet aus dem Check-Abschnitt des Skripts, möglichst mit dessen Formulierungen, Begriffen und Bezeichnungen. Kein neuer Stoff. Ohne eigene Überschrift.
- Übernimmt nicht jede Darstellung des Skripts: Eine Tabelle wie „mathematisches Konzept – Ansatz – Kennzahl“ kommt nur aufs Blatt, wenn sie hier mehr hilft als eine kurze Aufzählung oder das Diagramm.
- Darf eine Liste oder kleine Tabelle und einen Graphen (`graph.html`) enthalten. Kein Rechenweg (der steht im Musterbeispiel). Oft sagt ein beschrifteter Übersichtsgraph auf einen Schlag, worum es geht (Vorbild: erste Karte des Warm-Ups, Kennzahlen direkt am Graphen); dann keine zusätzliche Liste derselben Begriffe.
- Wiederholt nicht, was der Überblick danach stichpunktartig sagt.
- Begriffe und Symbole, die der Check-Abschnitt aus der Skript-Einführung oder einem früheren Themenblock übernimmt, ohne sie zu erklären, stellt der Infotext kurz vor (z. B. die ökonomischen Kennzahlen mit Symbol und Bedeutung, bevor sie mathematischen Konzepten zugeordnet werden). Das Blatt steht für sich, die Einführung des Skripts liegt nicht vor.
- Ein Widget des Abschnitts erscheint hier höchstens als Graph seiner Starteinstellung; der Arbeitsauftrag dazu wird eine Druckvariante (siehe 6a und 8).

### Erarbeitungsaufgabe (6a)

- Optional, direkt nach dem Infotext und vor dem Musterbeispiel: eine Aufgabe, mit der ein Zusammenhang erarbeitet wird (Herleitung, Muster entdecken), z. B. die Druckvariante eines Widgets, dessen Arbeitsauftrag eine Herleitung ist (Zinseszins: Kapital Jahr für Jahr → $K_n=K_0\cdot q^n$).
- Eher weglassen, wenn die Formel im Alltag nur eingesetzt wird und die Aufgabe sie bloß an einem Zahlenbeispiel bestätigt (Rückmeldung 2026-12-19, Tilgungsrechnung 03: Restschuldformel für $k=2$ gegen den Tilgungsplan nachgerechnet, gestrichen). Die Zeit gehört dem Üben.

### Überblick (6b)

- Direkt vor dem Musterbeispiel, als Kasten mit der Überschrift **„Überblick“** (immer dieser Name, auch bei Schritten; entschieden 2026-12-10): stichpunktartig, was bei dieser Kompetenz zu tun bzw. zu wissen ist. Gibt es eine feste Reihenfolge, nummeriert (wie das Schema „Integral formulieren, Stammfunktion bestimmen, Grenzen einsetzen, Wert berechnen“ im Integral-Blatt, siehe **Erprobung**), sonst als einfache Aufzählung, z. B. Begriffe beim Deuten von Wahrscheinlichkeiten ($P(A\cup B)$, $P(A\cap B)$, $P_A(B)$).
- **Allgemeingültig:** Jeder Punkt gilt für alle Fälle des Checks. Schritte, die nur manche Fälle brauchen (hinreichende Bedingung bei Extremstellen, nicht bei Nullstellen), gehören nicht als eigener Schritt hinein (Beispiel: Kennzahl zuordnen → rechnerischen Ansatz formulieren → lösen → Antwort mit Einheit).
- Quelle sind die Tipps des Checks und der Check-Abschnitt des Skripts; die Tipps sind nicht immer Schritte, deshalb ist der Kasten eine KI-Stelle. Keine Grafik, kurz (meist 3–6 Punkte), keine Wiederholung des Infotexts in anderen Worten.
- Ersetzt den früheren Merkkasten am Ende des Blatts. Früher Name: „Vorgehensweise“.

### Hinführende Aufgaben (8)

1–3 Aufgaben zwischen Musterbeispiel und Trainingsaufgabe, nach dem Fading-Prinzip. Typen:

- **Teilweise gelöst** (bevorzugt): Variante des Musterbeispiels oder Aufgabe zum Szenario mit Lücken im Lösungsweg. Verwendet **dasselbe Vorgehen und dieselbe Darstellung wie das Musterbeispiel** (Tabellenform, Schema), damit die Progression auf dieses Schema hinarbeitet; keine neue Darstellung (Gegenbeispiel: Tabelle mit $k$ und $P(X\ge k)$, wenn das Musterbeispiel anders rechnet).
- **Zuordnung:** Für einen leichten Einstieg Begriffe, Ansätze oder Bilder durch Linien verbinden lassen, wie auf der ersten Mitmachen-Karte im Warm-Up (z. B. Kennzahl ↔ Ansatz). Satz als dreispaltige Tabelle `<table class="ab-zuordnung">` (links Begriff mit ●, Mitte leer, rechts ● mit Gegenstück), Vorbild Ganzrat 04.
- **Selbsterklärung** (optional, sparsam): Frage zum Musterbeispiel („Warum wird hier …?“). Kostet Unterrichtszeit, die beim Üben fehlt.
- **Druckvariante eines Widgets (in der Regel Pflicht, wenn der Check-Abschnitt ein Widget hat):** Sie entfällt, wenn sie über die Rechenaufgaben des Blatts hinaus nichts bringt (Tilgungsplan 01: das Widget zeigt nur den Tilgungsplan, der ohnehin gerechnet wird; Rückmeldung 2026-12-19); `render.py` meldet den Hinweis dann weiter, er bleibt begründet stehen. Aus dem Arbeitsauftrag („Schiebe …, wann …?“) wird eine Aufgabe auf Papier: einzeichnen, ablesen, begründen. Diagramm zum Einzeichnen groß und mit Gitter. Die Darstellung des Widgets bleibt erhalten (ein Zeitstrahl wird ein beschrifteter Zeitstrahl, keine Tabelle). Erarbeitet sie einen Zusammenhang, steht sie als 6a vor dem Musterbeispiel, sonst hier. Pflicht ist eine Druckvariante je Widget, nicht je Instanz. Mehrere verschiedene Widgets sind erlaubt, wenn sie Verschiedenes zeigen; eine weitere Instanz desselben Widgets mit anderer Voreinstellung braucht keine eigene Druckvariante (darf aber z. B. die Sternchenaufgabe liefern).
- **Darstellungswechsel:** z. B. Ergebnis im Graphen zeigen, Rechnung in Worten deuten.

Die Aufgaben führen auf den Typ der Trainingsaufgabe hin, nicht auf deren konkrete Zahlen. Keine Teilfrage, die eine andere Aufgabe des Blatts gleich wiederholt. Lückentexte sparsam, nur wo sie ein Fading tragen. Begründungen sind erlaubt, aber keine Pflicht (entschieden 2026-12-10).

**Selbst zeichnen:** Lebt der Check vom Ablesen aus Graphen, folgt nach der Trainingsaufgabe eine Aufgabe, in der die Lernenden die Situation selbst zeichnen (Konvention seit 2026-12-10, Vorbild Marktgleichgewicht Check 1). Sie soll sich nicht mit einer anderen Aufgabe des Blatts doppeln.

### Trainingsaufgabe (9)

- **1–3 Aufgaben** aus dem Pool des Checks je nach Länge (meist zwei; bei sehr langen eine, bei sehr kurzen auch mehr; nur eine auch, wenn sich die Aufgaben des Pools so gleichen, dass eine zweite nichts Neues übt, dann lieber eine eigene Aufgabe, z. B. selbst zeichnen, Vorbild Binomialverteilung 04), ohne Anpassung, jede als eigene nummerierte Aufgabe.
- **Verschieden, nicht doppelt** (2026-12-14): Mehrere Aufgaben decken möglichst die verschiedenen Varianten des Checks ab (Hypothesentest links- und rechtsseitig; $n$, $p$ und $k$ bei der Binomialverteilung; Rangkriterium mit eindeutiger, keiner und unendlich vielen Lösungen; Polypol und Monopol). Unabhängig davon möglichst verschiedene Reihenfolgen der Teilfragen (wo die Reihenfolge beliebig ist) und verschiedene Dimensionen (Matrizen). Zwei Aufgaben mit denselben Teilfragen in derselben Reihenfolge sind eine Wiederholung, keine Progression.
- **Plausibel:** Aufgaben mit unplausiblem Kontext (Kleinwagen über 20 Jahre finanziert) oder mit einer Teilfrage, deren Antwort in der Angabe steht, nicht wählen; in der Übergabe melden (Generator). Die Aufgaben steigen in der Schwierigkeit, wie die Aufgabenblöcke des Integral-Blatts (siehe **Erprobung**): erst eine mit handlichen Zahlen (z. B. LGS mit Koeffizient 1 vor $x_1$), dann eine schwierigere (entschieden 2026-12-10).
- Lückentext-Felder werden Antwortkästchen (Auswahl) oder Karofläche (Zahl).
- **Gesuchte Werte als Teilfrage** (2026-12-17): Besteht eine Teilfrage nur aus einem Variablennamen (z. B. „a“ beim Ablesen fehlender Werte in Verflechtungsdiagramm und Matrizen), setzt `arbeitsblatt.js` „$a=$ ___“ ohne Karofläche.
- **Gleichungssysteme abgesetzt** (2026-12-17): Generatoren schreiben LGS als Inline-Formel `\( \begin{align}…\end{align} \)`; auf dem Blatt setzt `arbeitsblatt.js` (`gleichungssystemAbsetzen`) sie abgesetzt und zentriert wie im Musterbeispiel, in Einleitung und Teilfragen.
- **Zahl oder „existiert nicht“** (2026-12-21): Felder `NUMERICAL_OPT` (im Training mit Kästchen „existiert nicht“) setzt `arbeitsblatt.js` als Lücke mit einem Kästchen „existiert nicht“ dahinter; im Lösungsblatt steht der Wert bzw. „existiert nicht“. Bei einer Gruppe aus $x_1$ und $x_2$ heißt es „$x_1$ und $x_2$ existieren nicht“, weil das Kästchen für beide gilt (2026-12-23). Stehen mehrere einzelne Felder in einer Antwort („$x_1=$ ___ $x_2=$ ___“ ohne Gruppe), hat jedes Feld sein eigenes Kästchen (2026-12-24).
- **Intervalle als eine Lücke** (2026-12-25): Antworten der Form „$I_1$: von ___ bis ___“ (Monotonie, Krümmung; `interval_field` im Generator) setzt `arbeitsblatt.js` als $I_1=$ ___ mit Kästchen „existiert nicht“. Die Klammern schreiben die Lernenden selbst, vorgedruckt würden sie die unbeschränkte Seite und das leere Feld verraten. Der Bildschirmhinweis zur Eingabe von „-inf“ entfällt auf Papier.
- **Lange Auswahllisten werden Formulieren** (2026-12-22): Auswahlfelder ab 16 Optionen (Deutung von Wahrscheinlichkeiten mit 16 bzw. 24 Optionen) setzt `arbeitsblatt.js` ohne Kästchen; die Antwort wird frei auf eine Karofläche geschrieben (2 Zeilen, `data-raum` überschreibt).
- **Baumwahl wird Zeichnen** (2026-12-15): Die Auswahl „Welches Baumdiagramm (A–D) passt?“ ist der digitale Ersatz fürs Zeichnen. Auf dem Blatt ersetzt `arbeitsblatt.js` sie durch „Zeichne das Baumdiagramm zum Sachverhalt.“ mit Karofläche (`data-raum` dieser Teilaufgabe, sonst 6); die Bäume A–D entfallen, das Lösungsblatt zeigt den passenden Baum.
- **Kein Einleitungssatz** (2026-12-15): Nach der Überschrift folgt direkt der Platzhalter. Keine generischen Arbeitsanweisungen wie „Löse die Aufgabe mit vollständigem Rechenweg.“ oder „Gib bei berechneten Werten den Rechenweg an.“ Auch keine Vorbemerkung zum Werkzeug wie „Integrale und Gleichungen löst du mit dem Rechner.“ (Rückmeldung 2026-12-17). Gar kein Hinweis vor Aufgaben aus dem Generator; Hinweise (Rechnereinsatz, neuer Rechenschritt) stehen nur bei den selbst erstellten Bausteinen wie den hinführenden Aufgaben oder im Überblick.
- **Lösung mit Rechenweg und Einheit** (2026-12-14): Der Export kennt nur Endwerte. Die Quelldatei schreibt deshalb zu jeder gewählten Aufgabe die Lösung selbst (Ansatz, gerundete Zwischenwerte, Ergebnis mit Einheit, per Python nachgerechnet): `<div class="ab-training-loesung" data-aufgabe="6" markdown="1">` im Platzhalter, sie ersetzt die automatische Lösung. Knapp halten: die Schritte, an denen man einen Fehler findet. Verlangt die schwierigere Aufgabe einen Schritt, den das Blatt noch nicht gezeigt hat, gehört er in den Überblick oder eine hinführende Aufgabe, nicht vor die Trainingsaufgabe (z. B. Vielfache beider Zeilen abziehen).
- **Reihenfolge der Teilfragen** (2026-12-17): wie im Training nach `questionOrder` in `checks.json`. Bei `shuffle` mischt `arbeitsblatt.js` die Teilfragen fest (Seed `check_id#Index`, dieselbe Funktion wie das Training), bei `fixed` gilt die Reihenfolge des Exports. `data-raum` und die eigene Lösung folgen der Reihenfolge auf dem Blatt; nach dem Rendern am Blatt ablesen. Aufgaben mit Eingaben in der Darstellung werden nicht gemischt.
- Auswahl: Die Quelldatei nennt die Aufgaben mit ihrem Index im Pool (`data-ab-training="6"`), weil nur sie die Schwierigkeit einschätzt. `auto` (glatteste Ergebnisse, bei Gleichstand die erste) bleibt für eine einzelne Aufgabe ohne Stufung. Unrunde Zwischenrechnungen sind hinzunehmen (2026-12-08). Wird der Pool neu erzeugt, die Auswahl prüfen.
- Hat der Check zwei Varianten (z. B. Polypol und Monopol, links- und rechtsseitiger Test), kommt aus jeder Variante eine Aufgabe, auch wenn das Blatt länger wird (bestätigt am Testlauf Hypothesentests 02, 2026-12-10).
- Die schwierigere Aufgabe ist schwieriger durch die Sache, nicht durch große Zahlen: Unter gleich schweren Aufgaben die mit handlicheren Koeffizienten wählen.

### Fehler finden (10)

- Je Check eine eigene Datei `lernbereiche/<gebiet>/<lb>/fehlerloesungen/<NN>-<sammlung>.md`, angelegt wie die Beispiele (`layout: null`, `permalink`). Sie dient später auch anderen Modulen (z. B. Recall, Feynman: „Erkläre, was hier falsch gemacht wurde“).
- Aufbau mit drei festen Abschnitten: `## Aufgabe`, `## Fehlerhafte Lösung`, `## Auflösung` (Fehlerstelle, zugrunde liegende Fehlvorstellung, richtige Lösung). Front Matter zusätzlich `fehlvorstellung:` (ein Satz).
- **Genau ein Fehler**, und zwar ein inhaltlicher (Fehlvorstellung), kein Tipp- oder bloßer Rechenfehler. Folgefehler sind konsequent weitergerechnet, alles andere ist richtig. Alle Zahlen per Python nachrechnen.
- Die Fehlvorstellung ist eine der typischen des Checks, bevorzugt eine, die im Test als Distraktor vorkommt (Feld `fehler`) oder im Skript als typischer Fehler genannt ist.
- Eigenständig wie ein Beispiel (eigener Kontext, kein Bezug auf Skript-Szenario oder Musterbeispiel).
- **Aufbau auf dem Blatt** (2026-12-14): Aufgabe und fehlerhafte Lösung bilden zusammen das Material im gestrichelten Kasten (der Kasten beginnt direkt mit dem Aufgabentext, ohne Kopfzeile; vor der Lösung steht „Diese Lösung enthält einen Fehler.“, entschieden 2026-12-14). Darunter folgen die Aufträge als Teilaufgaben a), b), c), jede mit eigenem Schreibraum: a) Fehler finden und erklären, was falsch gedacht wurde; b) korrigieren; c) Plausibilitätsprüfung („Woran hätte man ohne Rechnung erkennen können …?“, `data-zusatz`), wo es eine gibt. Ohne Partnerarbeit: Das Blatt wird auch allein bearbeitet.
- Die Plausibilitätsfrage ist nicht schon durch die fehlerhafte Lösung beantwortet (Gegenbeispiel: „0,0513 > 0,05“ steht schon in der Lösung).

### Sternchenaufgabe (11)

- Immer eine, deutlich als Zusatz markiert (★). Zusätzliche Schwierigkeit innerhalb des Checks: Sonderfall, Umkehraufgabe, Grenzfall des Modells, Begründung allgemein statt am Zahlenbeispiel. Kein Stoff späterer Checks.
- Steht für sich wie jede Aufgabe (siehe „Didaktische Grundlage“): kein Bezug auf frühere Aufgaben des Blatts; was sie braucht, nennt sie selbst.

### Abschlusscheck (12)

- 5 der 10 Test-Fragen zum Ankreuzen, **je Blatt gewählt** (2026-12-14; `data-ab-test="0,3,4,7,9"`, Index 0-basiert): Die Auswahl deckt die Teile des Lernziels und die zentrale Fehlvorstellung des Blatts ab, über die Progression verteilt. Die frühere feste Regel (Fragen 1, 3, 5, 7, 9, `auto`) traf oft nicht den Kern. Antwortreihenfolge fest gemischt, damit Blatt und Lösungsblatt zusammenpassen.
- Das Lösungsblatt nennt nur die richtige Antwort; das Test-Feld `fehler` ist intern und wird nicht gezeigt (2027-01-01).
- Mängel der Testfragen selbst (schwache Distraktoren, richtige Antwort am längsten, Verteilung der Buchstaben) sind Sache des Moduls Test, nicht des Blatts; bei der Auswahl schwache Fragen meiden.
- Keine Selbsteinschätzung auf dem Blatt (entschieden 2026-12-10): Am Ende eines Arbeitsblatts wirkt sie verloren. Ihr Platz ist später „Meine Checks“. Das Lernziel oben bleibt.

### Graphen

- **Schwarz-weiß lesbar:** Das Blatt wird oft schwarz-weiß gedruckt. Farben dürfen bleiben, aber keine Information darf nur an der Farbe hängen. `arbeitsblatt.js` schreibt den Namen jeder Funktion direkt an ihren Graphen und blendet die Legende aus (standardmäßig am letzten sichtbaren Punkt; steigend links darüber, fallend rechts darüber, fallend am rechten Rand links darunter, damit nichts abgeschnitten wird; 2026-12-20). Achsen aller Diagramme mit Dezimalkomma (2026-12-20). Überschneiden sich Beschriftungen, legt die Quelldatei die Stelle je Funktion fest: `{"term": …, "name": "K(x)", "beschriftung_x": 12, "beschriftung_seite": "rechts"}` (Seite `links`, `rechts`, `oben`, `unten`, `rechts_unten`, `links_unten`). Gilt auch für Diagramme aus Beispielen und Trainingsaufgaben. Bei einer Trainingsaufgabe steht die Lage am Platzhalter: `data-beschriftung='[{"name":"a","beschriftung_x":-2,"beschriftung_seite":"oben"}]'` (2026-12-25). Punkte (`punkte`) sind am Bildschirm nur beim Überfahren beschriftet; auf dem Blatt zeigt `"label"` die Beschriftung sichtbar an (`"label_seite"` wie oben, `"ohne_punkt": true` für eine Beschriftung ohne Punkt, z. B. in einer Fläche, `"ax"`/`"ay"` in Pixeln für eine abgesetzte Beschriftung mit Hinweispfeil wie im Warm-Up).
- **Gitter** (entschieden 2026-12-23): dasselbe wie am Bildschirm, keine eigene Schrittweite (`xdtick`/`ydtick` nur in den Ausnahmen aus `docs/inhalte.md`, „Gitter“). Abzulesende Werte müssen nicht auf Gitterlinien liegen; das Schätzen dazwischen ist Teil der Kompetenz. Die Lösung nennt den Wert mit „=“; dass er nur ungefähr abgelesen werden kann, ist klar.
- **Histogramme der Binomialverteilung** (2026-12-15): Auf Papier müssen Balkenhöhen auf zwei Nachkommastellen ablesbar sein. `arbeitsblatt.js` (`histogrammeAblesbar`) setzt deshalb für jedes Histogramm (Include `histogramm-binomial-einzel.html` und Trainingsaufgaben) ein beschriftetes Gitter alle 0,05 und ein feines alle 0,01 (kumuliert: 0,1 und 0,02; auch für leere Diagramme zum Einzeichnen mit y-Achse „P(X = k)“ oder „P(X ≤ k)“), Achsentitel, Dezimalkomma und schmale Ränder. Lösungen nennen abgelesene Werte mit „≈“ auf zwei Nachkommastellen; Balken unter 0,005 zählen als 0.
- **Verflechtungsdiagramme** (2026-12-17): auf dem Blatt und im Lösungsblatt 62 mm hoch über die Satzbreite (`arbeitsblatt.css`), auch in Trainingsaufgaben; die drei Knotenreihen brauchen nicht mehr.
- **Venn-Diagramme** (2026-12-24): aus Musterbeispiel und Training setzt `arbeitsblatt.js` (`vennKompakt`) sie 52 mm hoch. In der Quelldatei `venn-druck.html` (SVG): mehrere nebeneinander, leer zum Schraffieren (`leer=true`) oder mit Einträgen je Teilfläche; Parameter im Kopf der Datei.
- **Mehrere ähnliche Bilder** (z. B. Polypol und Monopol): Ist das zweite Bild wichtig, schlank unterbringen, etwa zwei kleinere Diagramme nebeneinander, statt es wegzulassen.

### Schreibraum

- Wo geschrieben oder gerechnet wird, steht eine Karofläche (5-mm-Kästchen) direkt unter dem Auftrag, nicht ein Verweis auf das Heft. Lückenrechnungen, Ankreuzen und Einzeichnen in ein Diagramm brauchen keine.
- Die Höhe wird **je Teilauftrag am tatsächlichen Rechenweg** geschätzt (nicht pauschal je Aufgabentyp), in **Schreibzeilen** (1 Zeile = 2 Kästchen = 1 cm; `<div class="ab-raum" style="--zeilen:n">`). Lieber etwas zu viel als zu wenig, aber kein Füllraum.

| Auftrag | Schreibzeilen |
|---|---|
| Wert ablesen, kurzes Ergebnis | 1 |
| Begründung oder Deutung in einem Satz | 2 |
| Erklären, beschreiben und begründen (mehrere Sätze) | 3–4 |
| Rechnung | je Umformungsschritt eine Zeile, dazu eine für den Antwortsatz |
| Fehler finden (erklären, korrigieren, prüfen) | Summe der Teilaufträge, meist 5–7 |

- **Lücken zum Ausfüllen** müssen Handschrift fassen, die größer ist als Druckschrift. In Formeln immer `\luecke[Breite]` (MathJax-Makro im Layout, Standard 4 cm), nie `\underline{\hspace{…}}`: Eine unsichtbare Stütze gibt der Lücke Schreibhöhe und lässt Wurzeln, Klammern und Zeilenabstand mitwachsen. Breite etwa 5 mm je erwartetem Zeichen, mindestens 15 mm (Matrixeintrag wie „−12“), Term mit mehreren Gliedern 5 cm. Im Text `<span class="ab-luecke"></span>` (7 mm hoch, mindestens 30 mm breit).

- **Tabellen zum Ausfüllen** (`{: .ab-ausfuelltabelle}`): erste Spalte vorgegeben, die übrigen zum Eintragen; die Spalten haben feste, gleiche Breiten. Einträge so planen, dass sie handschriftlich in eine Spalte passen.
- **Rechnungen mit mehreren Matrizen oder Schritten** (Gauß-Algorithmus, Fehler finden mit Korrektur): je Matrix etwa zwei Zeilen zusätzlich; eine Zusatzaufgabe desselben Rechentyps bekommt so viel Raum wie die Trainingsaufgabe.

- **Deterministische Bausteine** schätzen selbst: Trainingsaufgabe je Teilaufgabe 0 (Auswahl), 1 (Ablesen, erkennbar an Diagramm und Toleranz ≥ 0,5; eine große Toleranz allein kann relativ sein, z. B. bei Geldbeträgen) oder 4 (Rechnen); Fehler finden 6. Für lange Rechnungen (Gauß-Algorithmus, Hypothesentest) reicht die Schätzung nicht, dort überschreibt die Quelldatei (LGS 12, Hypothesentest 7). Die Quelldatei kann das überschreiben, weil nur sie den Rechenweg kennt: `data-raum="0,6"` (je Teilaufgabe; bei Eingaben in der Darstellung gilt der Wert des ersten Felds für die Fläche darunter, 0 = keine) bei der Trainingsaufgabe, `data-raum="7"` bei Fehler finden.

### Formelsatz

- Keine Erläuterungen als `\text{…}` in zentrierten Formelblöcken („Notwendige Bedingung“, „($x_1$ liegt nicht im Definitionsbereich)“): als Fließtext davor oder danach.
- Bezeichner aufrecht: römische Zeilennummern `\mathrm{II}`, Funktionsnamen `\operatorname{Bcd}`.
- Zeilenvektoren und Matrixzeilen als Array (`\begin{pmatrix} 1 & 2 & -1 \end{pmatrix}`), nie als Zahlenfolge im Fließsatz, in der ein Minus wie ein Rechenzeichen wirkt.
- Ergebnisfelder (Antwortzeilen) stehen unter dem Rechenraster, nicht darüber. Ausnahme (2026-12-16): Lückentext-Antworten von Trainingsaufgaben (z. B. $K(x)=$ ___ $x^3+\ldots$) stehen über der Karofläche; gerechnet wird darunter, eingetragen oben. Das ist gewollt und kein Befund.
- **Zeilenlänge** (Rückmeldung 2026-12-16): Eine abgesetzte Formel passt in die Satzbreite, auch im HTML (im PDF fällt ein Überstand nicht auf). Lange Ketten, besonders Rechnungen im Lösungsblatt, mit `aligned` an `=` oder `\approx` umbrechen: Ansatz in die erste Zeile, Zahlen und Ergebnis in die zweite. Richtwert: etwa 70 Zeichen TeX ohne Brüche je Zeile.

### Lösungsblatt

- Sammelt die Lösungen aller Bausteine in der Reihenfolge des Blatts: Verständnisfrage, hinführende Aufgaben, Trainingsaufgabe (Ergebnisse), Fehler finden (Auflösung), Sternchenaufgabe, Abschlusscheck (Buchstabe und richtige Antwort).
- Lösungen der KI-Stellen stehen in der Quelldatei direkt bei der Aufgabe (`<div class="ab-loesung" data-titel="…">`) und werden beim Aufbau ins Lösungsblatt verschoben.
- **Lösungen bei den Aufgaben** (2026-12-30): Der Schalter „Lösungen bei den Aufgaben zeigen“ gilt für das ganze Blatt. Karoflächen und Schreiblinien entfallen, dafür steht die Lösung hinter der (Teil-)Aufgabe; Lücken, Tabellen und Kreuze füllt er an Ort und Stelle, soweit sie sich eindeutig zuordnen lassen, sonst steht die Lösung darunter. Verschobene Seitenumbrüche sind dabei in Ordnung; ausgeschaltet bleibt das Blatt unverändert. Damit die Zuordnung gelingt: Lösungen mit a), b), c) wie die Aufgabe gliedern, Lückenrechnungen und Ausfülltabellen in der Lösung in derselben Form wie in der Aufgabe schreiben. Technik: `assets/js/modules/arbeitsblatt-loesungen.js`.
- Rechnungen zeigen gerundete Zwischenergebnisse, damit Lernende einzelne Schritte nachvollziehen können; jede Zeile muss mit den angegebenen Zahlen nachrechenbar sein (Regel in `docs/inhalte.md`, entschieden 2026-12-08).

## Entschieden, nicht melden

Vom Fachautor entschieden. Die unabhängige Prüfung meldet diese Punkte nicht, die Kontext-KI ändert sie nicht. Neue Grundsatzentscheidungen aus der Sichtung kommen hier dazu (mit Datum), nicht in einzelne Prüfberichte.

- **Aufbau:** keine Überschrift über Infotext und Erarbeitung; kein Merkkasten am Ende; keine Selbsteinschätzung; keine Angaben zur Sozialform; keine Fußzeile.
- **Differenzierung:** Grundanforderung für alle, die Sternchenaufgabe für Schnelle. Keine eigenen Hilfen für Schwächere, keine Erklärung des Sterns (2026-12-14).
- **Abschlusscheck mit Vier-Felder-Tafeln:** Zeigen alle gewählten Fragen eine Tafel, setzt `arbeitsblatt.js` sie rechts neben Frage und Antworten und die Fragen zweispaltig; eine übrige letzte Frage bekommt die volle Breite. Die Frage mit den längsten Antworten deshalb zuletzt nennen (2027-01-02).
- **Abschlusscheck:** kein Rückverweis „falsch → Aufgabe X“ (2026-12-14); die Lösung nennt nur die richtige Antwort, keine Fehlvorstellungen (2027-01-01).
- **Sprache:** „wir“ im Musterbeispiel, Wechsel zwischen „wir“- und „man“-Stil und uneinheitliches Gendern sind in Ordnung (2026-12-14, 2026-12-16). Die Anrede bleibt „du“.
- **Umbruch und Leerraum:** Das Musterbeispiel darf über zwei Seiten umbrechen (2026-12-14). Leerraum, weil eine Aufgabe geschlossen auf die nächste Seite rückt, und Leerraum nach der letzten Aufgabe sind in Ordnung.
- **Trainingsaufgaben** (aus dem Export, unverändert): unrunde Zwischenrechnungen (2026-12-08); Lösungen von Ableseaufgaben als „≈ Wert“ ohne Toleranzangabe (2026-12-08); Lückentext-Antworten über der Karofläche (2026-12-16); Ergebnisschablone „$+$ ___ $x^2$“ auch bei negativem Koeffizienten; Formulierung „Das Betriebsoptimum beträgt … ME“ (2026-12-16); Entscheidungsfragen nur zum Ankreuzen, ohne eigene Begründung, auch wenn das Lernziel „begründen“ nennt (2026-12-17); zwei Trainingsaufgaben mit denselben Teilfragen in derselben Reihenfolge, wenn der Pool nur diese Form kennt und die Aufgaben verschiedene Fälle abdecken (Rangkriterium, 2026-12-17).
- **Histogramme:** Achsentitel „Anzahl der Treffer k“ auch dort, wo der Kontext andere Wörter verwendet (z. B. Verspätete); bleibt vorerst (2026-12-17).
- **Generator `ablehnungsbereich` (Hypothesentests):** Auftrag „Bestimme den Ablehnungsbereich“ statt Entscheidungsregel im Sachzusammenhang; bleibt so (2026-12-18).
- **Lücken im Bruch:** Die Schreiblinie einer Lücke im Zähler liegt dicht über dem Bruchstrich und wirkt wie ein Doppelstrich; bleibt so (2026-12-23).
- **Zahlsatz:** Beträge in Rechnungen (Musterbeispiel, Fehler finden, Lösungen) als Formel, im Fließtext (Trainingsaufgaben, Aufgabentexte) als normaler Text; der Wechsel der Schrift ist gewollt (2026-12-17).
- **Musterbeispiel einer Steckbriefaufgabe:** Bedingungen aufstellen und das Gleichungssystem lösen genügt, eine eigene Probe braucht es nicht (2026-12-16).
- **Musterbeispiel eines LGS mit Parameter:** keine Probe nötig; den Lösungsvektor kann es angeben, muss es aber nicht (2026-12-17).
- **Trainingspool LGS mit Parameter:** immer $x_3=t$ ist eintönig, bleibt aber so (2026-12-17).
- **Finanzmathematik:** $q=1+\frac{p}{100}$ gilt als bekannt; Generator-Einleitungen und Aufgaben müssen es nicht eigens erklären (2026-12-17).
- **Baumdiagramme in Trainingsaufgaben:** Die eigene Lösung nennt die Stellen mit Kreisziffern ①–⑩, auch wenn der Aufgabenbaum nur leere Kästchen zeigt (2026-12-18). Bäume ohne Titel sind in Ordnung (Platz), ebenso die knappe Fügung „Bestimme anhand des Baumdiagramms a) $P(A)$.“ (2026-12-21). Antwortlabels A)–D) im Abschlusscheck neben Ereignissen $A$, $B$ bleiben vorerst (2026-12-18). Der Generator-Hinweis „(auf 4 NKS gerundet)“ ist systemweit offen, nicht je Blatt melden.
- **Trainingspool Lagerräumung (mehrstufige Produktionsprozesse):** Der Bereich beginnt immer bei $t=0$, weil die vierte Komponente $t$ selbst ist; bleibt so. Der mehrzeilige Produktionsvektor steht in Trainingsaufgaben als Spaltenvektor im Fließtext, auch wenn er die Zeile aufreißt; keine Zeilenschreibweise mit Transponiert-Zeichen (2026-12-19). Im Pool zu Check 6 (Produktionsvektor zu einer Vorgabe) fragen die Teilfragen nur nach $t$; den Produktionsvektor zeigt das Musterbeispiel einmal, je Teilfrage wird er nicht abgefragt. Die Einleitung nennt immer $\vec{k}_v$ und $\vec{p}$, auch wenn nur eins gebraucht wird (2026-12-20).
- **Trainingspool Tilgungsplan aufstellen:** immer die ersten beiden Zeilen bei gegebener Annuität; so gewollt für den ersten Check des Lernbereichs (2026-12-19).
- **Trainingspool Zinssatzwechsel (Tilgungsrechnung):** immer dieselben drei Teilfragen in derselben Reihenfolge (ursprüngliche Annuität, Restschuld beim Wechsel, neue Annuität); das ist das Lösungsschema des Checks und bleibt so (2026-12-20).
- **Diagramme in Trainingsaufgaben:** fehlende Achsentitel und ein grobes Gitter, an dem Werte nur abgeschätzt werden können, sind in Ordnung (2026-12-20).
- **Musterbeispiel und Sonderfälle:** Das Musterbeispiel muss nicht jeden Sonderfall des Checks (z. B. Randstellen) selbst zeigen; ein allgemeiner Hinweis darin genügt (2026-12-20).
- **Trainingspool Lineare Zusammenhänge erkennen:** Die Sachsituationen lassen sich meist am Signalwort lösen („je“, „%“, „verdoppelt“, „aufgeteilt“); das ist in Ordnung (2026-12-21).
- **Zuordnungsaufgaben (Gleichungen zu Graphen):** Ob die Teilfragen in der Reihenfolge der Graphen stehen oder gemischt sind (`questionOrder`), ist egal (2026-12-23).
- **Trainingspool Schnittpunkte bei Parabeln:** Zwei Parabeln mit gleichem Öffnungsfaktor kommen nicht vor; bleibt so, der Fall kommt auf dem Blatt und im Test vor (2026-12-23).
- **Trainingspool Sachsituationen vergleichen (lineare Funktionen):** Die Aufgaben fragen nach der Stelle gleicher Werte und entscheiden an einem einzelnen Wert; eine Bereichsangabe („für weniger als … / mehr als …“) verlangen sie nicht. Die Stelle ist die Schwelle, die Entscheidung prüft die Seite; bleibt so (2026-12-21).
- **Sternchenaufgabe:** darf etwas über den Stoff des Checks hinausgehen (z. B. ewige Rente als Grenzfall), solange sie für sich lösbar ist (2026-12-17).

## Ablage und Erstellung

- **Quelldatei:** `lernbereiche/<gebiet>/<lb>/arbeitsblatt/<NN>-<sammlung>.md` (Dateiname wie bei den Beispielen), `layout: arbeitsblatt`, `module_key: arbeitsblatt`, Front Matter mit `title` und `check_id`. Enthält nur die KI-Stellen (4, 5, 6, 6a, 6b, 8, 11) und Platzhalter für die deterministischen Bausteine.
- **Fehlerlösung:** `lernbereiche/<gebiet>/<lb>/fehlerloesungen/<NN>-<sammlung>.md` (siehe 10).
- **Skript bleibt Quelle.** Die Quelldatei ist ein abgeleitetes Produkt mit eigener Didaktik, kein umsortiertes Skript. Ein Umbau des Skripts in Abschnitte je Check wurde diskutiert und vorerst verworfen (2026-12-07).
- **Erstellen bei Bedarf**, nicht auf Vorrat: Quelldatei und Fehlerlösung eines Checks entstehen, wenn ein Arbeitsblatt gebraucht wird, werden durchgesehen und bleiben im Repo.
- **Skill** `/arbeitsblatt-erstellen` (`.claude/skills/arbeitsblatt-erstellen/`): Ablauf für neue Blätter und gezielte Änderungen, Render-Skript `scripts/render.py` (PDF, Übersichtsbild, mechanische Prüfhinweise, Material für die Prüfung) und die Aufträge der unabhängigen Prüfung (`pruefauftrag-fachlich.md`, `pruefauftrag-satz.md`).
- **Unabhängige Prüfung:** Eine frische Instanz ohne Erstellungskontext prüft Seitenbilder und Text samt Lösungsblatt und berichtet nur. Erprobt an den sechs Prototypen (2026-12-08): Die erste Runde fand Fehler, die beim Erstellen übersehen wurden, darunter Rundungen, zu schmale Lücken, Auftrag ohne Vorbereitung und Umbrüche. Offene Befunde je Blatt stehen in `arbeitsblatt/pruefberichte/`.
- Alle Zahlen in Quelldatei und Fehlerlösung per Python nachrechnen.

## Umsetzung

Prototyp (2026-12-07):

- **Modulseite** (seit 2026-12-17): Das Blatt steht wie die anderen Module in der App: Kopfzeile mit Lernbereichs- und Modulauswahl (Eintrag „Arbeitsblatt“ nur in Lernbereichen mit Blatt, Ziel ist das erste Blatt), Check-Reiter (nur Checks mit Blatt, je Reiter eine Seite) und Werkzeugleiste rechts; darunter die Druckleiste (Lösungsblatt, Drucken). `_layouts/arbeitsblatt.html` erbt von `module.html` (Kopf-Einbindungen `_includes/module/arbeitsblatt-head.html`). Menüziele und Reiter kommen zur Laufzeit aus `arbeitsblaetter.json`: `site.pages` in Kopfzeile oder Layout kostet je Seite über 1 s Build. Am Bildschirm ist das Blatt weißes Papier, auch im dunklen Theme: `.ab-blatt` setzt die App-Variablen auf Papierwerte, Diagramme übernimmt `plotsAufPapier` (`plotly-defaults.js`). Am Bildschirm erscheint das Blatt wie ein PDF in Seitenbreite (entschieden 2026-12-17): Das Papier (`.ab-papier`) ist immer in Druckbreite gesetzt (210 mm), Umbrüche, Abstände, Karos und Diagramme sind also die des Drucks; gezeigt wird es als Ganzes skaliert auf die Modulbreite (`w-work`, CSS-Transform, Maßstab und Höhenausgleich setzt `arbeitsblatt.js` bei jeder Größenänderung). Es gibt nur diesen einen Satz, auch auf dem Handy (dort verkleinert); keine Seitentrennung am Bildschirm. Bis der Aufbau fertig ist (`ab-bereit`), bleibt das Papier unskaliert und verborgen, weil die Seitenumbrüche in Druckgröße gemessen werden. Gedruckt wird nur das Blatt (`@media print` blendet Kopfzeile, Reiter, Leisten und die Farbflecken des App-Hintergrunds `body::before`/`::after` aus und hebt die feste Höhe der Modulseite auf). Die globalen App-Stile (`shared.css`: Reset von Abständen, Tabellen, `.table-scroll`, Pseudo-Elemente mit `border-box`, `.ab-info` des Abschöpfungs-Widgets) nimmt `arbeitsblatt.css` im Blatt zurück; der Druck ist damit gleich dem früheren eigenständigen Layout (geprüft an 10 Blättern, Wortpositionen identisch).
- Layout `_layouts/arbeitsblatt.html` (A4-Druckvorlage, bis 2026-12-17 eigenständig ohne App-Stylesheets; Kopf mit kleinem Logo in der Kopfzeile, Lernziel, Lösungsblatt; keine Fußzeile und keine Sozialform-Angaben, entschieden 2026-12-10), `assets/css/arbeitsblatt.css`, `assets/js/arbeitsblatt.js` (setzt die deterministischen Bausteine ein, sammelt die Lösungen, setzt MathJax und Plotly-Graphen; Diagramme von Trainingsaufgaben über `aufgaben/runtime/task-visuals.js`).
- Platzhalter in der Quelldatei: `data-ab-beispiel`, `data-ab-training="i"` (Index im Pool, 0-basiert), `data-ab-fehler` (optional `data-zusatz` als weiterer Auftrag), `data-ab-test="i,j,…"`; Lösungen der KI-Stellen als `.ab-loesung`. Der frühere Wert `auto` wird noch gelesen, neue Blätter verwenden ihn nicht.
- Quelldateien und Fehlerlösungen in `lernbereiche/<gebiet>/<lb>/arbeitsblatt/` und `fehlerloesungen/`: Marktgleichgewicht – Grundlagen `01-…`, `03-…` (gemeinsamer Szenariotext `00-szenario.md`), LGS `02-…`, Zinseszins `01-…`, Hypothesentests `01-…`, `02-…`, `03-…`, ganzrationale ökonomische Funktionen `04-…`.
- **Seitenumbrüche** (`mitFolgendemZusammenhalten` in `arbeitsblatt.js`): Chromium beachtet `break-after: avoid` nicht zuverlässig. Überleitungen (Überschriften, fette Zwischenzeilen, auch mit kurzer Formel wie „**Potenz** $(A\cdot B)^2$“, Sätze mit „:“, kurzer Auftrag unter einer Überschrift, Stichpunkt-Kopf, alles vor den Teilaufgaben einer Trainingsaufgabe) reservieren deshalb unsichtbar die Höhe ihres Folgeblocks (`.ab-ueberleitung::after` mit negativem Rand), in Ketten samt dessen Reserve und dem Abstand zum Folgeblock, soweit er die Sicherheit von 3 mm übersteigt (Außenabstand abgesetzter Formeln, 2026-12-14); Inhalt höchstens 60 mm, kurze Listen ganz, lange bis zum ersten Eintrag, Diagramme mit Zuschlag. Trainingsaufgabe und Abschlusscheck bleiben ungeteilt, wenn sie auf eine Seite passen, sonst brechen sie zwischen Teilaufgaben um.
- **Seitenzahlen** über ein Randfeld in `@page` (`@bottom-center`, „1 / 8“). Die Kopfzeile des Browsers (Datum, Titel) erscheint nur, wo oben Platz für sie ist: Chrome prüft die erste Seite, Edge jede Seite. Deshalb haben alle Seiten oben keinen Rand (`@page`, `margin-top: 0`); den Abstand gibt der Innenabstand von `.ab-blatt`, der sich mit `box-decoration-break: clone` auf jeder Seite wiederholt. Optimiert wird nur für den Druck aus Chromium (Chrome, Edge); die Lehrkraft erzeugt das PDF im Browser, andere Browser werden nicht eigens gepflegt (2026-12-10).
- **Satzspiegel im Druck** (2026-12-17): Ragt irgendetwas, auch Unsichtbares, über 178 mm hinaus, verkleinert Chromium beim Drucken das ganze Dokument still, auf allen Seiten. Drei Ursachen sind behoben: Die Screenreader-Kopie der Formeln (`mjx-assistive-mml`) ist im Druck ausgeblendet; das Lösungsblatt wird sichtbar aufgebaut, und alle Diagramme werden danach an die Satzbreite angepasst (Plotly zeichnet verborgen oder vor dem Einfügen mit 700 px); lange Formelketten werden mit `aligned` umgebrochen (Regel „Zeilenlänge“). `render.py` meldet jede Verkleinerung als Prüfhinweis („Druck auf … % verkleinert“), gemessen an der Titelzeile.
- **Lösungen beim Austeilen:** Das Lösungsblatt beginnt auf einer neuen Seite, aber nicht sicher auf einer Vorderseite (`break-before: right` beachtet Chromium nicht). Zum Austeilen Blatt ohne Lösungen drucken (Schalter „Lösungen“) und die Lösungen getrennt.
- Endet eine Teilaufgabe mit einer Ankreuzzeile ohne Karofläche (Auswahl in Trainingsaufgaben), hält `arbeitsblatt.css` 3 mm Abstand zur nächsten Teilaufgabe (2026-12-17).
- Teilaufgaben werden überall mit „a)“, „b)“ gezählt, nicht fett (2026-12-14), auch die der Trainingsaufgaben, von „Fehler finden“ und ihre Lösungen (`::marker` in `arbeitsblatt.css`).
- Lösung der Trainingsaufgabe: Zahlen mit so vielen Nachkommastellen wie die Toleranz braucht (mindestens 2, dann „≈“), Tausendergruppen ab vier Stellen mit geschütztem Leerzeichen (Zahlformat der Plattform, `CLAUDE.md`).
- Satzfallen: Eine Markdown-Tabelle als letztes Element eines `markdown="1"`-Blocks braucht eine Leerzeile vor `</div>`, sonst setzt kramdown sie nicht. `<` in Formeln der JSON-Daten (Tipps, Testfragen, z. B. `p<p_0`) maskiert das JS. In einer Inline-Formel `$…$` in einer Markdown-Zeile verschluckt kramdown den Zeilenumbruch `\\`, ein Spaltenvektor steht dann in einer Zeile; dort vier Backslashes schreiben (`\begin{pmatrix} x \\\\ 2x \end{pmatrix}`). In `$$`-Blöcken und in reinen HTML-Zeilen (z. B. Tabellenzellen) bleibt `\\`; `render.py` meldet die Stelle.
- Verlinkung: Spalte „Arbeitsblatt“ der Übersicht, nur bei Checks mit Blatt (per Liquid über `site.pages` mit `layout: arbeitsblatt`). `arbeitsblaetter.json` (check_id → URL) bleibt für `scripts/render.py` des Skills.

Beobachtungen aus den Prototypen:

- **Abschlusscheck:** Die Regel „Fragen 1, 3, 5, 7, 9“ traf in Check 1 vier gleichartige Fragen; seit 2026-12-14 wählt die Quelldatei die Fragen (siehe Baustein 12).
- **Trainingsaufgabe mit Diagramm** (Check 1): Lösung bei Ableseaufgaben als „≈ Wert“, ohne Toleranzangabe (entschieden 2026-12-08).

Beobachtungen aus dem Probelauf (2026-12-08), mit Entscheidungen vom selben Tag eingearbeitet (Szenario, Erarbeitungsaufgabe 6a, Widgets, Auswahl der Trainingsaufgabe, Merkkasten):

- **Langes Musterbeispiel:** Das Beispiel zu ganzrationalen Funktionen Check 4 (Polypol und Monopol) füllt gut zwei Seiten, das Blatt hat 7 Seiten plus 3 Seiten Lösungen. Noch offen.
- **Auftrag passt nicht zum Material:** Im Entwurf zum Zinseszins hieß es „Ergänze den Zeitstrahl“, gedruckt war eine Tabelle. Solche Fehler fallen beim Schreiben nicht auf, siehe Prüfung in den offenen Fragen.

## Erprobung im Unterricht

- **Integralrechnung, Flächeninhalte (2026-12-10):** Arbeitsblatt `docs/integral/flaecheninhalte.md`, außerhalb von MatheChecks und nicht nach dem Gerüst oben erstellt. Stunde klassisch: Input durch die Lehrkraft, danach Bearbeitung des Blatts. Rückmeldung der Klasse: „sehr, sehr gute Stunde“ und „sehr gutes Arbeitsmaterial“. Aufbau des Blatts: Satz mit Skizze, Vier-Schritte-Schema, Hinweis zur Klammer um $F(a)$; vier Musterbeispiele mit Graph, die je einen Fall zeigen (oberhalb, unterhalb, Aufhebung durch Symmetrie, gemischt); fünf Aufgabenblöcke mit wechselnden Anforderungen (rechnen, Vorzeichen deuten, ohne Rechnung begründen, Fehler finden, Grenze bzw. Parameter bestimmen); Lösungen am Ende. Lernziel, Abschlusscheck, Selbsteinschätzung, hinführende Aufgaben und Sternchenaufgabe hat es nicht. Die Rückmeldung bezieht sich auf Stunde und Blatt zusammen, deshalb lässt sie sich nicht allein dem Blatt zuschreiben.

## Offene Fragen

- **Einsatz nach Lehrerinput:** Das Gerüst ist auf ein Blatt angelegt, das den Input selbst liefert (Infotext, Erarbeitung). Das gut bewertete Integral-Blatt (siehe **Erprobung**) setzt den Input voraus, zeigt mehrere Musterbeispiele, die nach Fällen gestuft sind, und hat mehr Übungsraum. Offen: Variante für den Einsatz nach Lehrerinput, oder das Gerüst um mehrere gestufte Musterbeispiele erweitern.

- **Satz:** Druck-CSS aus dem Browser (heute) oder später LaTeX bzw. Paged.js für einen saubereren Satz (Seitenumbrüche, Lücken in Formeln).
- **QR-Code** zu Training oder Video im Fuß.
- **Prüfskript:** umgesetzt als Prüfhinweise in `scripts/render.py` (2026-12-16): Satzbreite, Bausteine, Lösungen, Auswahl, Satzregeln, geschützte Leerzeichen, Widget im Check-Abschnitt, Seitenzahl. Offen bleibt, was sich nur am Inhalt entscheiden lässt.
- **Langes Musterbeispiel:** alle Teilaufgaben durchgerechnet zeigen (heute) oder einen Teil auswählen.
- **Veralten des Infotexts**, wenn sich der Check-Abschnitt im Skript ändert (z. B. Hash des Abschnitts in der Quelldatei, Prüfskript meldet).
