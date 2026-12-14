# Bewertung: Ein LGS mit drei Unbekannten lösen
Themenbereich: Lineare Gleichungssysteme (Check 2) · Seiten: 10 (8 Aufgabenblatt, 2 Lösungen) · Datum: 14.12.2026

## Gesamturteil
Solides Blatt mit sinnvollem Bogen von der Anknüpfung (Additionsverfahren) über Musterbeispiel, Lückentext und freie Aufgaben bis zu Fehleranalyse und Sonderfall (Nullpivot). Die Schwächen liegen weniger in der Didaktik als in der Konsistenz: Die Notation der Zeilenumformungen ist uneinheitlich, ein Hinweis passt nicht zur Aufgabe, und die Zeilenvektoren im Abschlusscheck werden fehlerhaft gesetzt. Dazu kommen viele halbleere Seiten. Mit diesen Korrekturen wäre das Blatt „rund“.

## Stärken
- **Anknüpfung:** Der Einstieg über das bekannte 2×2-Additionsverfahren und die Begründung, warum bei drei Unbekannten mehrere Schritte nötig sind, motiviert den Gauß-Algorithmus gut.
- **Aufgabe 1 als Brücke:** Die erlaubten Umformungen werden zuerst entdeckt und danach als „elementare Zeilenumformungen“ benannt. Die Distraktoren sind gut gewählt (·0, nur eine Seite verändern, Gleichung streichen), und die Lösung begründet mit der Umkehrbarkeit.
- **Fehlende Unbekannte → 0:** Das wird schon im Einführungsbeispiel (S. 1) gezeigt und in Aufgabe 4 (II ohne x₂) und Aufgabe 6 wieder aufgegriffen.
- **Überblick-Box:** Die sechs Schritte sind knapp und handlungsorientiert, inklusive Hinweis, dass jede Umformung auch rechts vom Strich wirkt.
- **Progression:** Musterbeispiel → Lückentext (A2) → freie Lösung mit Leitkoeffizient 1 (A3) → Leitkoeffizient ≠ 1 (A4) → Fehleranalyse (A5) → Nullpivot/Zeilentausch (★ A6). Das ist eine klare, gut begründete Steigerung.
- **Aufgabe 5:** Die Fehleranalyse zielt auf einen typischen, genau einen Fehler (rechte Seite nicht mit umgeformt). Teil 3 zeigt den Sinn der Probe („nur Gleichung I erfüllt, weil unverändert“) besonders überzeugend.
- **Lösungen** zu A2, A5 und A6 mit Rechenweg und kurzer Begründung, nicht nur mit Endwerten.
- **Grundlayout:** ruhig, gut lesbar, Karopapier als Arbeitsfläche, Lernziel-Box klar abgesetzt.

## Schwächen

**Fachliche Konsistenz / Notation**
- **Uneinheitliche Notation der Umformungen.** Musterbeispiel und A2 schreiben die Umformung rechts neben die Ausgangsmatrix (`II − 4·I`). Die Lösungen schreiben sie über einen Pfeil (`→` mit `III+2·II`). Der Abschlusscheck lässt den Malpunkt weg (`II − 2I`, `III − 3II`). Lernende sollen nach Überblick Schritt 4 „jede Umformung notieren“, bekommen aber drei Schreibweisen vorgeführt.
- **Hinweis in A4 passt nicht zum System.** Das Beispiel `2·II − 3·I` setzt die Koeffizienten 3 und 2 voraus. Hier gilt aber a₁₁ = a₂₁ = 2, also reicht `II − I`, und für III ist `2·III + I` angemessen. Das generische Beispiel führt eher in die Irre. Außerdem fehlt die Bedingung, dass der Faktor vor der umgeformten Zeile ≠ 0 sein muss. Das ist genau die Lücke zu Aufgabe 1 (×0).
- **Elementare Zeilenumformungen vs. A4-Hinweis:** Die Definition (S. 1) nennt drei Einzelumformungen. A4 erlaubt dann „Zeile multiplizieren und Vielfaches addieren“ in einem Schritt. Ein Satz würde reichen: „Das sind zwei erlaubte Umformungen hintereinander.“
- **Musterbeispiel ohne Probe,** obwohl die Überblick-Box sie als Schritt 6 verlangt und A2 und A5 sie einfordern. Das Vorbild widerspricht der eigenen Regel.
- **Musterbeispiel:** Die Ausgangsmatrix steht zweimal hintereinander („In Matrixform erhalten wir“ und dann identisch noch einmal mit Umformungen). Das ist redundant.
- **Ungenaue Formulierung im Intro:** „Ein LGS mit drei Unbekannten … hat drei Gleichungen“ klingt wie eine allgemeine Aussage. Gemeint ist „hier betrachten wir LGS mit …“.
- **Römische Zeilennummern** werden kursiv als Mathevariablen gesetzt (*I*, *II*, *III*). Dadurch sieht `2I` im Abschlusscheck aus wie ein Produkt mit einer Variablen *I*.

**Didaktischer Aufbau**
- **A2 verrät eigene Lücken:** Die dritte Matrix zeigt Zeile II vollständig (−3 | −10) und füllt damit die Lücken der zweiten Matrix aus. Das Rückwärtseinsetzen zeigt `−8x₃` und füllt damit die Lücke in Zeile III. Wenn das als Selbstkontrolle gewollt ist, sollte es so benannt sein. Sonst Lücken konsequent halten.
- **A5:** Die Anweisung „Löse das lineare Gleichungssystem“ passt nicht zum eigentlichen Auftrag (Fehler finden). Der Partnerauftrag („Erkläre deiner Partnerin …“) passt nur bedingt zu einer Plattform, die auch zum Selbstlernen gedacht ist. Besser wäre eine Alternative wie „… oder notiere in einem Satz“.
- **Differenzierung schmal:** Nur A6 trägt einen Stern. Für schwächere Lernende gibt es nach A2 keine weitere gestützte Aufgabe, etwa eine Hilfe zur Wahl des Faktors. A4 ist faktisch ebenfalls eine Erweiterung, ist aber nicht markiert.
- **A3/A4:** Die Reihenfolge „Schreibe den vollständigen Rechenweg auf.“ vor „Löse das LGS.“ ist umgedreht. Die Ergebnisfelder x₁, x₂, x₃ stehen *über* dem Rechenfeld, also vor dem Rechenweg.

**Sprachliche Klarheit**
- Die Anrede wechselt zwischen „du“ (Intro, Aufgaben), „man“ (Gauß-Erklärung) und „wir“ (Musterbeispiel).
- „Nun verwenden wir **wieder** die ausführliche Schreibweise“: Das „wieder“ ist im Musterbeispiel unklar, weil das Musterbeispiel selbst nie mit Gleichungen gerechnet hat.

**Layout & Typografie**
- **Zeilenvektoren im Abschlusscheck fehlerhaft gesetzt:** Das Minus wird als Rechenoperator gesetzt. `(1 2 − 1 | 4)` liest sich wie „2 minus 1“, und Option D `(1 − 2 − 1 | 4)` sieht aus wie ein Rechenausdruck. Bei einer Aufgabe, die genau die Vorzeichen prüft, ist das kritisch. Abhilfe: echte Matrix-/Array-Umgebung oder Kommas bzw. größere Abstände.
- **Lückenmatrix in A2:** Sie ist deutlich breiter und höher als die Nachbarmatrizen, die Spalten fluchten nicht, die Klammern wirken überdehnt.
- **Matrizen im Musterbeispiel** sind nicht an einer gemeinsamen Achse ausgerichtet, sondern springen treppenartig nach links.
- **Gleichungssysteme uneinheitlich gesetzt:** In A2, A5 und A6 zentriert, in A3 und A4 linksbündig. In A4 und A6 stehen die Variablen nicht spaltengerecht untereinander, obwohl S. 1 genau diese Ausrichtung als Vorbereitung auf die Matrix vorführt.
- **Weißraum:** S. 3, 4, 5 und 7 sind im unteren Drittel bis zur Hälfte leer, S. 8 ebenfalls zur Hälfte. Mögliche Abhilfe: Rechenfelder vergrößern (A3–A6 brauchen eher mehr Platz) oder Aufgaben zusammenlegen.
- **Lösungen A3/A4:** Die Werte stehen ohne Trennzeichen (`x₁ = 9 x₂ = 7 x₃ = 8`).
- Das Probe-Raster in A2 ist für drei Gleichungen knapp.

**Diagnostik / Abschlusscheck**
- Der Check prüft nur Teilschritte (Matrixzeile, eine Zeilenumformung, Reihenfolge beim Rückwärtseinsetzen, eine Einsetzrechnung). Keine Aufgabe prüft eine fehlende Unbekannte (0-Eintrag), den Nullpivot oder Zeilentausch, Umformungen mit Faktor vor der Zielzeile (A4-Typ) oder den Fehler aus A5 als gezielten Distraktor. Diese Inhalte des Blatts bleiben damit undiagnostiziert.
- **Frage 4** mischt zwei Konstrukte: welche Variable zuerst bestimmt wird und welchen Wert sie hat. D (x₃ = 4) ist ein Rechenfehler-Distraktor zu einer Frage, die nicht nach dem Rechnen fragt.
- **Frage 5** ist reines Kopfrechnen (9 − 2 − 3) und auf diesem Niveau wenig aussagekräftig.
- Es fehlt eine Rückkopplung an das Lernziel bzw. ein Verweis „bei Fehler in Frage X → Aufgabe Y / Musterbeispiel“.

## Vermutlich systematisch
- **Notation der Zeilenumformungen und Setzen der Matrizen.** Musterbeispiel/Lückentext, Lösungsdarstellung und MC-Check rendern Umformungen offenbar über verschiedene Bausteine (Annotation rechts, Pfeil-Label, Inline-Text ohne Malpunkt). Die Zeilenvektoren im Check entstehen wohl als Inline-Formel statt als Array. Vermutung: Es fehlt eine zentrale Notationsvorgabe bzw. eine gemeinsame Render-Funktion für Matrix, Zeile und Umformung.
- **Generische Hinweistexte.** Das „z. B. 2·II − 3·I“ in A4 wirkt wie ein fester Vorlagetext für den Aufgabentyp „Leitkoeffizient ≠ 1“, der nicht aus den konkreten Koeffizienten abgeleitet wird. Dasselbe Muster zeigt der Standardsatz „Löse das lineare Gleichungssystem.“ in A5.
- **Vorlage „freie Rechenaufgabe“:** Anweisungsreihenfolge, Ergebnisfelder über dem Raster, linksbündiges LGS ohne Spaltenausrichtung und Lösungen nur mit Endwerten treten bei A3 und A4 identisch auf. Das spricht für ein Template, nicht für eine Einzelentscheidung.
- **Seitenumbruch „eine Aufgabe pro Seite“** mit fester Rastergröße statt inhaltsabhängigem Fluss führt zu den wiederkehrenden halbleeren Seiten.
- **Lückentext-Generator ohne Abgleich der Folgeschritte.** Die Lücken in A2 werden in späteren Matrizen bzw. Zeilen mit Werten wieder ausgegeben. Vermutlich werden die Stufen unabhängig voneinander maskiert.
- **Abschlusscheck aus festem Itempool-Schema** (Zeile ablesen, eine Umformung, Rückwärtseinsetzen) statt aus den Aufgaben des Blatts abgeleitet. Deshalb fehlen Sonderfälle (0-Eintrag, Nullpivot, Fehlertyp aus A5).
- **Konsistenz zwischen Bausteinen wird nicht geprüft:** Überblick fordert Probe ↔ Musterbeispiel ohne Probe; Anrede du/man/wir; „wieder“ ohne Bezug. Das deutet darauf hin, dass Erklärung, Überblick und Musterbeispiel getrennt erzeugt und nicht gegeneinander geprüft werden.
- **Römische Zeilennummern** werden durchgängig im Mathemodus kursiv gesetzt. Das ist eine globale Satzregel, die sich zentral beheben lässt, etwa mit `\mathrm{II}`.
