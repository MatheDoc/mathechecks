# Test-Aktivität

Kurze Single-Choice-Fragen pro Check für den schnellen Kompetenz-Abruf.
Ausgabeformate: Test-Modul der Plattform (zweites Glied der Check-Kette nach dem Training) und Moodle-XML.

## Ablage

```
test/<gebiet>/<lernbereich>/<check_id>.json
```

- Eine JSON-Datei pro Check, Dateiname = `check_id` (z. B. `stochastik__binomialverteilung__01.json`).
- Handgepflegte **Quelldateien** – keine Generator-Pipeline, kein Eintrag in `project_config.json`. Varianten einer Rechenfrage stehen als Wertezeilen in derselben Datei (Abschnitt „Varianten“).
- Erzeugte Moodle-XMLs liegen unter `moodle/<gebiet>/<lernbereich>/`: eine pro Check (`<check_id>.xml`) sowie eine Sammeldatei für alle Checks des Lernbereichs (`alle_checks.xml`).

## JSON-Schema

```json
{
    "fragen": [
        {
            "frage": "Gegeben sind \\(P_1(0 \\mid 0)\\) und \\(P_2(6 \\mid 3)\\). Wie groß ist \\(m\\)?",
            "antworten": ["\\(0{,}5\\)", "\\(2\\)", "\\(-0{,}5\\)", "\\(6\\)"],
            "fehler": ["\\(\\frac{Δx}{Δy}\\) vertauscht", "Vorzeichenfehler", "nur \\(x_2\\) abgelesen"]
        }
    ]
}
```

- `frage`: Fragetext, LaTeX inline als `\\( … \\)`, abgesetzt als `\\[ … \\]` (für Matrizen und Tafeln, siehe „Matrizen und Tafeln zeigen, nicht beschreiben“).
- `antworten`: genau 4 Einträge, **die erste ist die richtige** (Mischen übernimmt Moodle bzw. das Test-Modul). LaTeX ist auch in Antworten erlaubt.
- **Antwortlänge:** möglichst ≤ 60 Zeichen (inkl. LaTeX-Markup), hartes Maximum 90 Zeichen – längere Antworten passen nicht in die fix dimensionierten Antwort-Buttons des Test-Moduls und werden von `test/test_coverage.py` als ungültig gemeldet.
- `fehler` (optional): beschreibt die Distraktoren, `fehler[i]` gehört zu `antworten[i+1]`. Nur intern: hilft beim Schreiben guter falscher Antworten. Test-Modul, Karteikarten, Spielhalle, Arbeitsblatt und Moodle-Export zeigen die Texte nicht an (Entscheidung 2027-01-01), weil sich aus einer falschen Antwort nicht klar ablesen lässt, wo der Fehler lag. Allgemeine Beschreibungen sind zulässig.
- `kurz` (optional, Boolean, Standard `true`): Die Testfragen bilden zugleich den Kurzfragen-Pool für Karteikarten, „Wo stehe ich?“ und Spiele (`docs/plattform/lernformate.md`, `docs/plattform/spiele.md`), dort gemischt über Lernbereiche. `"kurz": false` nimmt eine Frage aus diesem Pool; im Test-Modul und im Moodle-Export bleibt sie. Nur setzen, wenn sich die Frage nicht sinnvoll eigenständig formulieren lässt (Regel „Eigenständig verständlich“).

## Varianten (Erprobung)

Wo eine Frage eine kleine Rechnung mit konkreten Zahlen ist, droht nach wenigen Durchläufen Auswendiglernen der Antwort. Solche Fragen können mehrere Fassungen mit anderen Zahlen tragen. Für Begriffs-, Notations- und Formelfragen ist das Wiedererkennen erwünscht; sie bekommen keine Varianten. Umgesetzt für alle Lernbereiche (Stochastik, Analysis, Lineare Algebra, Finanzmathematik).

```json
{
    "frage": "Für \\(X\\sim B(4;0{,}5)\\): Wie groß ist \\(\\mu\\)?",
    "antworten": ["\\(2\\)","\\(4\\)","\\(0{,}5\\)","\\(8\\)"],
    "fehler": ["Versuchsanzahl unverändert übernommen","…","…"],
    "vorlage": {
        "frage": "Für \\(X\\sim B([[n]];[[p]])\\): Wie groß ist \\(\\mu\\)?",
        "antworten": ["\\([[r]]\\)","\\([[f1]]\\)","\\([[f2]]\\)","\\([[f3]]\\)"]
    },
    "rechnung": {"r": "n*p", "f1": "n", "f2": "p", "f3": "n/p"},
    "varianten": [
        {"n": "4", "p": "0{,}5", "r": "2", "f1": "4", "f2": "0{,}5", "f3": "8"},
        {"n": "10", "p": "0{,}2", "r": "2", "f1": "10", "f2": "0{,}2", "f3": "50"}
    ]
}
```

- `vorlage`: Fragetext und vier Antworten mit Platzhaltern `[[name]]`. Die Reihenfolge der Antworten und `fehler` gelten für alle Varianten. Nennt ein Fehlertext konkrete Zahlen der Aufgabe, bekommt die Vorlage zusätzlich `fehler` mit Platzhaltern.
- `varianten`: Wertezeilen, eine je Fassung. Werte sind Texte, so wie sie eingesetzt werden (`"0{,}5"`, `"\\sqrt{5}"`). Jede Zeile enthält alle Platzhalter der Vorlage; zusätzliche Hilfswerte sind erlaubt, wenn die `rechnung` sie verwendet (z. B. Steigung und Achsenabschnitt, aus denen der Term entsteht). Richtwert: 5 bis 8 Zeilen, bei reinen Rechenfragen (Nullstelle, Funktionswert) 12 bis 20.
- `frage`/`antworten` bleiben ausgeschrieben und entsprechen der ersten Wertezeile. Das Arbeitsblatt (Abschlusscheck) und alles, was keine Varianten kennt, nutzen diese Grundfassung.
- `rechnung` (dringend empfohlen): Formel je berechnetem Platzhalter in Python-Schreibweise (erlaubt: `sqrt`, `floor`, `ceil`, `round`, `abs`, `min`, `max` sowie für Texte `term(…)` für Polynomterme, `term(2,-6)` ergibt `2x-6`, und `vz(…)` für Zahlen mit Vorzeichen), ausgedrückt in den übrigen Platzhaltern. `test/test_coverage.py` rechnet damit jede Wertezeile nach und meldet Abweichungen sowie Zeilen, in denen zwei Antworten gleich sind.
- Die Wertezeilen wählt man beim Schreiben aus (kopfrechenbar, jeder Distraktor bleibt als eigener Fehler erkennbar); sie werden nicht zur Laufzeit ausgewürfelt. Glatte Ergebnisse entstehen durch Rückwärtskonstruktion: Die Zeile gibt das Ergebnis vor (z. B. die Nullstelle), die `rechnung` bildet daraus die Angaben der Frage. Auswertung an einer Stelle: `test/fassungen.py`. Zum Eintragen dient `test/varianten_eintragen.py` (Wegwerfskript je Lernbereich, Beispiel im Kopf der Datei): Es fügt die Varianten hinter der bestehenden Frage ein, ohne die Datei neu zu formatieren, und prüft jede Zeile sofort.
- Wirkung: Das Test-Modul und die Spiele ziehen je Durchlauf eine Fassung, sodass nie zwei Fassungen derselben Frage in einem Test stehen. Der Moodle-Export kennt keine Varianten: Er schreibt je Frage die Grundfassung, also weiterhin 10 Fragen je Check.
- Eine Frage mit Varianten zählt weiter als eine der 10 Fragen des Checks.

## Didaktische Regeln

- Single-Choice, genau 4 Optionen, genau 1 richtig.
- Keine Hilfsmittel (kein Taschenrechner, keine Formelsammlung); ca. 10–20 Sekunden pro Frage.
- **Eigenständig verständlich:** Jede Frage funktioniert ohne vorherige Fragen, Skript, Training oder Kenntnis ihrer Lernbereichszuordnung. Konkrete Angaben und Ereigniszuordnungen müssen in der Frage stehen; keine Verweise wie „in diesem Check“.
- **Frage oder Aufforderung:** Karteikarten zeigen die Frage ohne die Antworten. Sie muss deshalb allein sagen, was zu tun ist: als Frage oder als Aufforderung („Löse … nach … auf.“, „Berechne …“), beides ist gleichwertig. Reine Rechenaufträge stehen besser als Aufforderung („Berechne \\(A\\cdot B\\).“ statt „Wie groß ist …?“); nach einer Größe im Sachzusammenhang oder einem einzelnen Wert darf weiter gefragt werden. Nicht geeignet ist ein Satzanfang, den erst die Antwort vervollständigt („Aus … folgt:“, „Beträge werden …“). Auch „Welche Beschreibung/Probe passt zu …?“ ist ohne Antworten zu offen; besser direkt fragen, möglichst so, dass es nur eine richtige Antwort gibt. Ebenso zu offen sind „Welche Aussage ist richtig?“, „Was folgt?“ und „Was gilt?“; besser konkret: „Wie viele Lösungen hat das LGS?“, „Sind \\(A\\) und \\(B\\) unabhängig? Begründe.“ Lässt die Frage mehrere Darstellungen zu, die gewünschte nennen („in Scheitelpunktform“). Die Situation gehört in jede Frage (z. B. „Ein Würfel wird einmal geworfen.“). Gegenprobe: die Frage ohne Antworten und ohne Lernbereich lesen.
- **Matrizen und Tafeln zeigen, nicht beschreiben:** Geht es um eine Matrix, eine Zeilenumformung oder einen Zwischenstand, steht die ganze Matrix abgesetzt in der Frage, statt sie in Worten zu umschreiben („lauten die ersten Einträge der Zeilen I, II, III links 1, 1, 3“). Bewährte Formen: Matrix und Umformung geben, neue Zeile fragen; Matrix vorher und nachher zeigen, Umformung fragen („Welche Zeilenumformung macht aus … die Matrix …?“). Zwei Matrizen untereinander, nebeneinander passen sie am Handy nicht. Erweiterte Matrizen und einzelne Zeilen mit `\\begin{array}{ccc|c}`; mit `\\;` getrennte Einträge setzt MathJax vor einem Minus wie eine Differenz. Dasselbe gilt für Vier-Felder-Tafeln: als Formel mit `\\begin{array}{c|cc|c}` und `\\hline`, aufgebaut wie in `docs/inhalte.md`, das gesuchte Feld mit `?`; keine HTML-Tabellen, denn nur Formeln laufen in Karteikarten, Spielen und Moodle-Export gleich. Umformungen im Kopf direkt verlangen („Löse … nach … auf.“), nicht ihren ersten Schritt erfragen.
- **Fachkürzel kurz erläutern:** \\(p_N\\), \\(k_v\\), BM, RZ, ZE, \\(\\overline{A}\\) bei Tests usw. in der Frage benennen („die Nachfragefunktion \\(p_N\\)“), außer die Frage zielt gerade auf die Bedeutung des Kürzels.
- Gängige Schulnotation (\\(f'\\), \\(P(A)\\), \\(\\mu\\) bei Binomialverteilungen), Fachbegriffe und naheliegende Standardannahmen dürfen vorausgesetzt werden. Nur nötige Angaben ergänzen, keine langen Definitionen. Kontext-Checks prüfen übertragbare Teilkompetenzen statt die Erinnerung an eine konkrete Trainingsaufgabe.
- **Kontextfrei:** Testfragen lehnen sich nicht an die Sachkontexte aus Skript, Beispiel, Training oder Video an (kein Leitszenario, keine wiederkehrenden Flugreisen, Lieferanten usw.). Sie prüfen die Teilkompetenz am abstrakten Kern: Ereignisse \(A\), \(B\), Funktionen, Baum, Tafel, Formel. Wo ein Sachbezug zur Kompetenz gehört (z. B. Text in Symbole übersetzen), genügt ein neutraler Einzeiler ohne Bezug zu den übrigen Inhalten des Lernbereichs.
- **Atomarität:** Jede Frage prüft möglichst eine kleine Teilkompetenz, kein mehrschrittiges Verfahren.
  - Zu groß: „Aus zwei Punkten die Funktionsgleichung bestimmen."
  - Geeignet: „Welche Formel brauchst du zuerst, um m zu berechnen?" – oder bei bewusst trivialen Zahlen nur die Berechnung von m.
- Keine künstliche Komplexität: keine unnötigen Informationen, komplizierten Zahlen oder Zusatzschritte. Im Mittelpunkt steht der schnelle Abruf, nicht die Rechenlast.
- **Distraktoren:** möglichst konkrete, plausible typische Fehler oder Fehlvorstellungen (z. B. Vorzeichenfehler, vertauschte Formelteile), idealerweise aus der korrekten Lösung durch genau diesen Fehler entstehend. Allgemeine Fehlerantworten sind zulässig.
- Umfang: 10 verschiedene atomare Fragen pro Check; punktuell mehrere Varianten einer Frage, wo Auswendiglernen der Antwort droht.
- **Keine Grafiken:** Test-Fragen kommen ohne Abbildungen aus. Didaktisch oft wünschenswert, aber im Moodle-XML-Export nur mit Workarounds (Base64/Dateianhänge) machbar und im 10–20-s-Format kaum sinnvoll erfassbar.

## Fragenarten

- **Wert bestimmen:** Mini-Rechnung mit bewusst einfachen Zahlen (siehe Beispiel oben).
- **Notation deuten:** z. B. „Was bedeutet \\(P(X \\geq 4)\\)?" → mindestens / höchstens / weniger als / mehr als 4 Treffer.
- **Notation bilden (Umkehrrichtung):** „‚höchstens 4 Treffer' – schreibe als Wahrscheinlichkeit." → \\(P(X \\leq 4)\\) usw.
- **Formel-/Ansatzwahl:** „Welche Formel brauchst du zuerst, um m zu berechnen?"
- **Umformen als Aufforderung:** „Löse \\(A\\cdot X=B\\) nach \\(X\\) auf. Die Matrix \\(A\\) ist invertierbar."
- **Entscheiden und begründen:** „Ist \\(f(x)=x(4-x)\\) eine quadratische Funktion? Begründe." – vier sinnvolle Optionen aus Ja/Nein mit richtiger und falscher Begründung, nie nur zwei echte Möglichkeiten.
- **Nächster Schritt:** „Du hast m berechnet. Was ist der nächste Schritt?"
- **Voraussetzung erkennen:** „Welche Bedingung muss erfüllt sein, damit X binomialverteilt ist?"
- **Plausibilität/Schätzen ohne Rechnung:** „Ohne zu rechnen: Ist \\(\\mu\\) größer, kleiner oder gleich 10?" mit einer vierten sinnvollen Option – prüft Größenordnungsgefühl.
- **Begriff ↔ Definition zuordnen:** „Wie heißt die Stelle, an der der Graph die x-Achse schneidet?"

Die Liste ist offen – zulässig ist jede Frageart, die die Regeln oben erfüllt (atomar, ohne Hilfsmittel, ohne Grafik, in 10–20 s beantwortbar).

## Moodle-Export

Konverter: `moodle/test_to_moodle.py` – liest alle JSON-Dateien und schreibt pro Check eine Moodle-XML nach `moodle/<gebiet>/<lernbereich>/<check_id>.xml` sowie pro Lernbereich `moodle/<gebiet>/<lernbereich>/alle_checks.xml`. Beide nutzen Fragetyp `multichoice`, `single=true`, `shuffleanswers=true`, Fragenname `<check_id>-NN` und Kategoriepfad `$course$/<gebiet>/<lernbereich>/<check_id>`. Die `fehler`-Einträge werden nicht übernommen. Vorlage für die XML-Parameter: `moodle/gebiet__lernbereich__01.xml`.

Aufruf: `python moodle/test_to_moodle.py [FILTER]`, z. B. mit `quadratische-funktionen` nur für einen Lernbereich. Kleiner- und Größerzeichen in Formeln maskiert der Konverter, sonst liest Moodle `p<k` als HTML-Tag.
