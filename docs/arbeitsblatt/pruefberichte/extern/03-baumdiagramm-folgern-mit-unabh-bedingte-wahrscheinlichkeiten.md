# Bewertung: Baumdiagramme interpretieren (mit bedingten Wahrscheinlichkeiten)
Themenbereich: Stochastik · Bedingte Wahrscheinlichkeiten, Check 3 · Seiten: 14 (11 Aufgaben + 3 Lösungen) · Datum: 14.12.2026

## Gesamturteil
Das Blatt ist didaktisch gut gebaut: Ein durchgehendes Szenario, eine Vorhersage zur Basisrate, eine Fehleranalyse und ein Transferauftrag zum inversen Baum führen schlüssig auf die zentrale Fehlvorstellung (Bedingung und Ereignis vertauscht) hin. Abzüge gibt es für widersprüchliche Rundungskonventionen, wechselnde Ereignisnamen und Fachbegriffe, zwei verschiedene Baum-Renderer, zwei fast identische Aufgaben 4/5 und viel Leerraum. Der Abschlusscheck verwendet die Zahlen des Musterbeispiels wieder und prüft das Kernziel (P_B(A) berechnen) nicht ab.

## Stärken
- **Roter Faden über die Basisrate:** Aufg. 1b lässt vor jeder Rechnung schätzen (Haarriss bei Alarm), die Auflösung auf S. 2 erklärt den Effekt („viel mehr intakte als defekte Rahmen“), Aufg. 7 (Spamfilter) greift ihn wieder auf. Das ist echte Verstehensorientierung und keine bloße Formelanwendung.
- **Fehlvorstellung gezielt angesteuert:** Die Vertauschung von P_D(A) und P_A(D) kommt in Aufg. 1a (Aussage 3), in der Erklärung und in Aufg. 6 (Fehleranalyse) vor, und die Lösungen benennen sie jedes Mal ausdrücklich.
- **Aufg. 6, Teil 3** („Woran hätte man ohne Rechnung erkennen können …?“) ist eine sehr gute Plausibilitätsfrage, und die Musterlösung begründet sie sauber über den Vergleich mit dem Anteil der Busfahrenden an allen.
- **Sinnvolle Progression:** Aufgaben zu Richtig/falsch → Beschreibung ↔ Symbol (Aufg. 2) → Lückenlösung (Aufg. 3) → selbstständig (Aufg. 4/5) → Fehleranalyse (Aufg. 6) → Transfer ★ (Aufg. 7). Das Scaffolding wird schrittweise abgebaut.
- **Gute Kontrastitems in Aufg. 5:** b) P(A∩B̄), e) P_A(B̄) und f) P_B̄(A) unterscheiden sich sprachlich nur leicht. Daran wird genau die Unterscheidung „und“ / „von den …“ / „unter denen, die …“ trainiert.
- **Unabhängigkeit mit Kontrastpaar:** Aufg. 4 ist unabhängig (0,30 = 0,30), Aufg. 5 ist abhängig. Die Behauptungen sind sachlogisch formuliert („kein Zusammenhang“, „beeinflusst nicht“) statt formal, das stärkt die Deutung.
- **Klarer Notationshinweis** im Szenario („Im Index steht die Bedingung, in der Klammer das Ereignis …“) und die Deutung „Wahrscheinlichkeit = Anteil = Teil/Ganzes“ sind gute Verstehensanker.
- Die Lösungen zu Aufg. 1, 3, 6 und 7 sind begründet und liefern Deutungssätze, nicht nur Zahlen.

## Schwächen

**Fachliche Konsistenz**
- **Rundungskonvention widersprüchlich:** Aufg. 2 verlangt „gerundet auf vier Nachkommastellen“, die vorausgefüllte Musterzeile zeigt aber 0,038. Auch die Lösungen nennen 0,95, 0,002, 0,914 und 0,088. Aufg. 4/5 wiederum geben 1,0000 und 0,0000 an, also 4 NKS selbst für sichere bzw. unmögliche Ereignisse. Die Bäume mischen ebenfalls: 4 NKS an allen Ästen (S. 1–5, 9) gegenüber 2 NKS an den Ästen (Aufg. 4/5). Das Musterbeispiel rechnet mit 0,8.
- **Ereignisbuchstaben wechseln die Rolle:** Im Szenario steht A für das Ereignis der *zweiten* Stufe (Alarm), im Überblick, im Musterbeispiel und ab Aufg. 3 für das der *ersten* Stufe. Auf derselben Doppelseite steht deshalb P_A(D) (Bedingung zweite Stufe) neben „P_A(B): Ast der zweiten Stufe“. Für Lernende, die gerade die Rolle des Index lernen, ist das eine unnötige Störquelle.
- **Uneinheitliche Fachbegriffe:** „Pfadende“ (Überblick, Aufg. 1), „Endwahrscheinlichkeit“ (Abschlusscheck 2 und 5), „Endpfade“ (Abschlusscheck 4). Bei den Ästen heißt es einmal „Ast von A nach B“ (Aufg. 6), einmal „am B-Ast nach A“ (Abschlusscheck 1, mehrdeutig).
- **Kriterium für Unabhängigkeit doppelt und uneinheitlich:** Im Überblick reicht P_A(B) = P_Ā(B), im Musterbeispiel heißt es, es „muss P_A(B) = P_Ā(B) *und* P_A(B̄) = P_Ā(B̄) gelten“. Die zweite Bedingung folgt aus der ersten, ihre Erwähnung legt aber zwei getrennte Prüfungen nahe.
- **Arbeitsauftrag passt nicht zur Lösung:** Aufg. 4/5 verlangen „Gib bei berechneten Werten den Rechenweg an“, die Lösungen liefern nur Zahlen. Zur Selbstkontrolle der Rechenwege taugen sie damit nicht.

**Didaktischer Aufbau**
- **Aufg. 4 und 5 sind strukturell Klone**, beide mit 7 Teilen derselben Typen (P(Ā), Schnitt, Vereinigung, Sonderfall A∪Ā bzw. A∩Ā, Ast, inverse Bedingung, Behauptung). Zusammen sind das gut 3 Seiten mit wenig zusätzlichem Erkenntnisgewinn. Besser wäre eine der beiden als Pflicht und die andere als optionale Übung, oder Aufg. 5 auf die Kontrastitems b/e/f und g reduzieren.
- **Lesen und Berechnen sind vermischt:** Bei a), b), d), e) wird nur abgelesen, trotzdem gilt „Rechenweg angeben“ und die Antwort hat 4 NKS. Die Sonderfälle P(A∪Ā) und P(A∩Ā) sind reine Abfragen aus dem Überblick und lohnen kein eigenes Rasterfeld.
- **Aufg. 7 (★) ist nicht vorbereitet:** Der inverse Baum und die Kernidee „die Pfadenden bleiben dieselben“ kommen erst in der Lösung vor. Ein Satz im Überblick oder ein Hinweis in der Aufgabe („Tipp: Erstelle zuerst den Baum mit S auf der ersten Stufe“) würde genügen. Außerdem geht Aufg. 7 über das Lernziel „interpretieren“ hinaus (Aufstellen und Invertieren). Als ★ ist das vertretbar, die Bedeutung von ★ wird aber nirgends erklärt.
- **Differenzierung nur nach oben:** Abgesehen von der Lückenlösung in Aufg. 3 gibt es keine Hilfen (Tipps, gestufte Hinweise) für Schwächere.
- **Reihenfolge der Theorie:** Die Formel P_A(D) wird schon auf S. 2 im Szenariokontext eingeführt, dann folgen Überblick und Musterbeispiel, die sie mit anderen Buchstaben wiederholen. Szenario-Erklärung und Musterbeispiel überschneiden sich stark. Eins von beiden genügt, vorzugsweise das Szenario, weil es mit den Aufgaben verbunden ist.
- **Aufg. 6 ist leicht missverständlich aufgebaut:** a)–c) stehen wie ein normaler Arbeitsauftrag vor der fehlerhaften Lösung, die eigentlichen Aufträge 1–3 folgen erst danach. Der Hinweis „Diese Lösung enthält einen Fehler“ sollte vor den Teilaufgaben stehen, oder a)–c) sollten als „Aufgabenstellung“ markiert sein.

**Sprachliche Klarheit**
- „4 NKS“ (Aufg. 4/5) ist Jargon und uneinheitlich mit „vier Nachkommastellen“ (Aufg. 2).
- Generisches Maskulinum („Mitarbeiter“, Aufg. 4) neben „Schülerinnen und Schüler“ (Aufg. 6) und „Partnerin oder Partner“.
- Die Zeichensetzung schwankt: „a) P(Ā).“ mit Punkt, „f) die Wahrscheinlichkeit, …“ ohne.
- Abschlusscheck 1: „am B-Ast nach A“ ist schwer zu parsen. Klarer wäre „auf dem Ast von A nach B“.

**Layout & Typografie**
- **Zwei unterschiedliche Baum-Renderer:** Aufg. 1–3, 6, 7 haben große Kreise, aufrechte Groteskbuchstaben, dünne Linien und 4-NKS-Äste. Aufg. 4/5 haben kleine Kreise, kursive Mathebuchstaben (passend zum Fließtext), dickere Linien und 2-NKS-Äste. Im ersten Stil sitzen die oberen Astbeschriftungen auf der Linie und wirken unterstrichen (z. B. „0,9500“, S. 1).
- Nur der Musterbeispiel-Baum trägt einen Titel („Zahnreinigung und -gesundheit“).
- **Viel Leerraum, 14 Seiten:** Auf S. 3 sind etwa zwei Drittel leer, auf S. 8 etwa drei Viertel, auf S. 11 die Hälfte und S. 14 ist fast leer. Das Musterbeispiel-Kästchen bricht zwischen S. 2 und 3 um und lässt unten auf S. 2 eine Lücke.
- Aufg. 1b: drei Optionen im 2+1-Raster wirken unfertig. Eine Zeile mit drei Optionen oder vier sinnvolle Intervalle wären besser.
- Inline-Brüche im Fließtext (0,038/0,086 auf S. 2, die Formel im Überblick) sind sehr klein. Hier wäre der abgesetzte Satz besser.
- Kopfzeile mit Name/Datum steht nur auf S. 1 (und S. 12). Lose Blätter lassen sich so nicht zuordnen.

**Diagnostik / Abschlusscheck**
- **Zahlen aus dem Musterbeispiel wiederverwendet:** In Frage 1 (0,4), Frage 2 (0,2 und 0,05) und Frage 3 (0,4 / 0,1) stehen genau die Werte des Zahnputz-Beispiels. Die Fragen lassen sich deshalb durch Wiedererkennen beantworten statt durch Verstehen.
- **Das Kernziel wird nicht geprüft:** Keine Frage verlangt, P_B(A) zu berechnen oder eine bedingte Wahrscheinlichkeit „gegen den Baum“ zu deuten. Die Vertauschung kommt nur als Distraktor in Frage 1 vor.
- **Schwache Distraktoren:** In Frage 3 („schließen sich aus“, „Gegenereignisse“) und Frage 4 („1“) sind sie kaum plausibel. Ein Distraktor zu einer echten Fehlvorstellung wäre etwa „unabhängig, weil P(A) = 0,5“ oder in Frage 2 „P(B) = 0,2 + 0,05 = 0,25 ist P_A(B)“.
- **Ohne Rückmeldung:** Es fehlt der Verweis „falsch → Aufgabe X / Überblick Punkt Y“ und eine Selbsteinschätzung zum Lernziel.

## Vermutlich systematisch
- **Rundung und Zahlformat sind nicht zentral festgelegt:** Je nach Aufgabentyp entstehen 2, 3 oder 4 NKS, und die Musterzeile in Aufg. 2 widerspricht der eigenen Anweisung. Vermutlich formatiert jeder Aufgabengenerator selbst, ohne globale Regel (z. B. „Äste wie gegeben, berechnete Werte 4 NKS, exakte Werte ohne Auffüllen“).
- **Zwei Baum-Renderer im Einsatz:** Der Stilwechsel fällt genau mit dem Aufgabentyp „Löse die Aufgabe … anhand des Baumdiagramms“ (Aufg. 4/5) zusammen, das spricht für ein separates Template bzw. eine eigene Bibliothek für diesen Typ.
- **Aufgabentyp-Templates ohne Variation:** Aufg. 4 und 5 haben identische Teilaufgabenstruktur und Formulierungen („Bestimme anhand des Baumdiagramms auf 4 NKS gerundet“, „Gib … den Rechenweg an“), und die Lösungen geben nur Zahlen aus. Das deutet auf einen parametrisierten Generator hin, der dieselbe Item-Liste füllt und keinen Rechenweg erzeugt.
- **Generische Ereignisnamen A/B gegen szenariospezifische Namen:** Szenario und Aufg. 2 (D/A) stammen offenbar aus einer anderen Quelle als Überblick, Musterbeispiel und Übungsaufgaben (immer A/B). Es fehlt eine Prüfung, ob ein Buchstabe auf dem Blatt in zwei Rollen auftaucht.
- **Abschlusscheck aus dem Musterbeispiel gespeist:** Die identischen Zahlen (0,4 / 0,1 / 0,2 / 0,05) legen nahe, dass der Check-Generator die Musterbeispiel-Parameter wiederverwendet, statt neue Werte zu ziehen. Zudem scheint er Items nach Notationstypen statt nach Lernzielfacetten auszuwählen.
- **Seitenumbruch ohne Optimierung:** Große Leerräume (S. 3, 8, 11, 14) und Kästen, die umbrechen, sprechen für ein „neue Aufgabe → neue Seite“-Prinzip bzw. für Umbruchregeln, die keine Füllung nach Restplatz kennen.
- **Uneinheitliche Begriffe** (Pfadende / Endwahrscheinlichkeit / Endpfad; „4 NKS“ / „vier Nachkommastellen“) entstehen vermutlich in getrennt formulierten Prompts bzw. Templates ohne gemeinsames Glossar.
- **Fehlende ★-Legende und Inline-Brüche** sind Layout-Defaults des Systems, keine Eigenheit dieses Blatts.
