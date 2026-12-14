# Bewertung: Matrizen multiplizieren
Themenbereich: Matrizenrechnung · Check 3 · Seiten: 10 (8 Arbeitsblatt + 2 Lösungen) · Datum: 14.12.2026

## Gesamturteil
Fachlich sauberes, gut gestuftes Blatt mit einem klaren Kernalgorithmus (Dimensionen notieren → innere Zahlen vergleichen → Einträge einzeln → zusammensetzen), der im Musterbeispiel und in der ausblendenden Hilfe von Aufgabe 3 konsequent umgesetzt wird. Die Schwächen liegen vor allem darin, dass die Gerüste Lösungen verraten: Das Aufgabenformat nimmt die Entscheidung „definiert oder nicht?“ mehrfach vorweg, also genau den ersten Teil des Lernziels. Hinzu kommen das Rendering der Lückenmatrizen und ein Abschlusscheck, der den Vektor-Teil des Lernziels nicht abdeckt.

## Stärken
- **Roter Faden:** Der Überblick formuliert vier Handlungsschritte. Musterbeispiel und Aufgaben greifen sie wörtlich auf: Unterstreichen der inneren Zahlen, c₁₁-Notation, negative Einträge in Klammern, „nicht einzeln quadrieren“.
- **Grundbaustein zuerst:** Zeile·Spalte = Zahl (S. 1) wird vor dem Matrizenprodukt eingeführt. In Aufgabe 2 taucht das als „1 × 1 (eine Zahl)“ wieder auf. Das ist didaktisch elegant.
- **Fading in Aufgabe 3:** Die Hilfe nimmt Schritt für Schritt ab: c₁₁ vollständig, c₁₂ nur noch Ergebnis offen, c₁₃/c₂₁ Faktoren offen, c₂₂/c₂₃ frei, c) ganz ohne Vorgaben. Das ist vorbildlich.
- **Aufgabe 2** trennt die Dimensionsentscheidung sauber vom Rechnen und deckt alle Fälle ab: beide definiert, nur eines, Skalar vs. 3×3.
- **Fehleraufgabe 6** zielt auf die häufigste Fehlvorstellung (A² eintragsweise). Die Kontrolle über A·(A·v) gibt eine echte zweite Prüfstrategie.
- **Aufgabe 7 (★)** bietet echte Vertiefung (Muster → Begründung mit allgemeinem k) statt bloß mehr Rechnen.
- **Abschlusscheck-Distraktoren sind diagnostisch:** In Q5 steht B für eintragsweises Quadrieren und C für 2A, in Q3 steht C (8) für ein eintragsweises Produkt.
- **Layout** ist ruhig und minimalistisch, mit klar abgesetzten Kästen (Lernziel, Überblick, Musterbeispiel, Fehlerlösung) und Rechengittern.

## Schwächen
**Didaktik / Gerüst verrät Lösung**
- **Aufgabe 3a:** Verlangt ist „Prüfe, ob A·B definiert ist“, aber die Vorgabezeile druckt schon „Das Produkt ist definiert und hat die Dimension ___“. Damit entfällt die Prüfung.
- **Aufgabe 4/5:** a) fragt „welche Produkte sind definiert?“. Dann verraten aber
  - die Überschriften von b) („Berechne A·B“ bzw. „B·A“) die Antwort, und
  - die Ergebnisschablonen (2×1 bzw. 2×3 Leerstellen) zusätzlich die Dimension.
  Beides entwertet a). Besser wäre: „Berechne das definierte Produkt“, ohne vorgeformte Matrix.
- **Aufgabe 4 und 5 sind strukturgleich** (2×3 mit einem zweiten Faktor, eines der beiden Produkte definiert). Das ist Wiederholung ohne Progression. Eine der beiden sollte variieren, z. B. „beide definiert, aber verschiedene Dimension“ (2×3 · 3×2). Dadurch würde auch A·B ≠ B·A konkret erfahrbar. Das wird im Blatt nur behauptet (S. 1, Check Q4), aber nie an einem Beispiel gezeigt.
- **Aufgabe 1** prüft vor allem Vorwissen (Dimension, a_ij, Addition). Aussage 5 (Addition) liegt außerhalb des Lernziels. Hier wäre ein Item zur Multiplizierbarkeit passender.
- **Aufgabe 6:** Überblick Schritt 4 nennt den Fehler bereits wörtlich. Die Fehlersuche ist damit trivial. Die Gleichung A²·v = A·(A·v) (Assoziativität) wird ohne jede Einführung als „es gilt“ gesetzt.
- **Aufgabe 7b:** „multiplizierst … mit A“ legt die Reihenfolge nicht fest. Bei einem Blatt, dessen Kernbotschaft „Reihenfolge zählt“ ist, sollte sie benannt werden. Die Lösung verwendet (1 k; 0 1)·A.
- **Differenzierung:** Nur nach oben (★). Für Schwächere fehlt ein Einstieg zwischen Aufgabe 2 und 3, z. B. ein reines Matrix·Vektor-Produkt mit Gerüst, oder ein Hinweis-/Tippsystem.

**Konsistenz / Notation**
- Das Blatt schreibt durchgehend A·B und c₁₁, der Abschlusscheck dagegen AB und (AB)₁₁. Einheitlich bleiben, oder den Übergang explizit machen.
- **Kriterium in zwei Formulierungen:** S. 1 sagt „Zeilen von A so lang wie Spalten von B“, Überblick und Check sagen „innere Zahlen“ bzw. „Spaltenzahl von A = Zeilenzahl von B“. Inhaltlich gleich, aber die Brücke („Zeilenlänge = Spaltenzahl“) fehlt. Das ist genau die Stelle, an der Lernende verwechseln.
- **Überblick Schritt 3** verlangt, „Einträge einzeln notieren (c₁₁, …)“. Das Musterbeispiel a) (A·v) und die Aufgaben 3b/c rechnen aber direkt in der Matrix. Das ist kein Fehler, aber die Regel wird selbst nicht eingehalten.
- **Lösungen zu Aufgabe 1:** nummeriert 1–5, die Tabelle im Blatt ist unnummeriert.

**Layout / Rendering**
- **Lückenmatrizen (A3a/b, A4, A5):**
  - Vorgegebene Einträge (6, 3, Term) sitzen oben, Leerstriche auf der Grundlinie, die Spalten fluchten nicht.
  - Die Klammern berühren die Striche, bei A4 klebt das „=“ an der Klammer.
  - In den Lösungen (S. 9, A4/A5) zerfallen die Klammern in einzelne Haken.
- **Musterbeispiel** bricht mitten im Kasten auf S. 3 um. Danach bleiben S. 3, S. 7 und S. 8 zur Hälfte leer. Mit Seitensteuerung wären 7 statt 8 Arbeitsblattseiten möglich.
- **Aufgabe 4/5:** Die Ankreuzzeile von a) geht ohne Abstand direkt in b) über (gedrängt).
- **Check Q5:** Die Optionen B/D (Matrizen) stehen vertikal versetzt zu A/C.
- **Aufgabe 7:** Für a) (zwei 2×2-Produkte) und b) (allgemeine Rechnung + A¹⁰) ist der Rechenraum knapp, während S. 7 unten frei bleibt.

**Diagnostik**
- **Abschlusscheck ohne Vektor:** Kein Item zu Matrix·Vektor, obwohl das ein explizites Lernziel ist. Q4 ist zu leicht (D „AB = A + B“ ist kein ernsthafter Distraktor).
- **Kein Rückverweis:** Es fehlt die Zuordnung „falsch bei Frage x → Aufgabe y / Überblick Schritt z“. Damit bleibt der Check Selbstkontrolle ohne Konsequenz.

## Vermutlich systematisch
- **Gerüst-Generator kennt das Lösungsergebnis und rendert es in die Vorlage** (Ergebnisdimension, „ist definiert“, „Berechne A·B“). Vermutlich bauen die Templates die Vorgabezeilen aus der Lösung, ohne zu prüfen, ob die Teilaufgabe genau diese Information abfragt. Betrifft A3a, A4, A5 gleich, also kaum Zufall.
- **Lückenmatrix-Komponente** (Blanks in `pmatrix`/Array): vertikale Ausrichtung und Klammerabstand stimmen nicht. Derselbe Fehler tritt im Blatt und in den Lösungen auf, also eine gemeinsame Rendering-Funktion.
- **Aufgabengenerator mit festem Typ „2×3 + passender Partner, eines definiert“:** A4 und A5 sind dieselbe Schablone mit Zufallszahlen. Es fehlt anscheinend eine Variations-Regel über die Aufgabenfolge.
- **Notationsdrift zwischen Modulen:** Der Abschlusscheck stammt offenbar aus einem anderen Template- oder Prompt-Kontext (AB, (AB)₁₁) als Erklärung und Aufgaben (A·B, c₁₁). Ein globales Notations-Glossar pro Thema würde das verhindern.
- **Abschlusscheck wird nicht gegen das Lernziel gemappt:** Die Lernziel-Teilaspekte (Definiertheit, Matrix·Vektor, Matrix·Matrix, Potenz) sind nicht als Pflichtabdeckung hinterlegt, sonst fehlte das Vektor-Item nicht.
- **Paginierung ohne Kasten-/Leerraumsteuerung:** Kästen brechen um, Seiten bleiben halb leer. Typisch für automatischen HTML→PDF-Druck ohne `break-inside: avoid` bzw. Seitenoptimierung.
