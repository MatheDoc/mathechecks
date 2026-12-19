# Test-Aktivität

Kurze Single-Choice-Fragen pro Check für den schnellen Kompetenz-Abruf.
Ausgabeformate: Test-Modul der Plattform (zweites Glied der Check-Kette nach dem Training) und Moodle-XML.

## Ablage

```
test/<gebiet>/<lernbereich>/<check_id>.json
```

- Eine JSON-Datei pro Check, Dateiname = `check_id` (z. B. `stochastik__binomialverteilung__01.json`).
- Handgepflegte **Quelldateien** – keine Generator-Pipeline, kein Eintrag in `project_config.json`.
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

- `frage`: Fragetext, LaTeX inline als `\\( … \\)`.
- `antworten`: genau 4 Einträge, **die erste ist die richtige** (Mischen übernimmt Moodle bzw. das Test-Modul). LaTeX ist auch in Antworten erlaubt.
- **Antwortlänge:** möglichst ≤ 60 Zeichen (inkl. LaTeX-Markup), hartes Maximum 90 Zeichen – längere Antworten passen nicht in die fix dimensionierten Antwort-Buttons des Test-Moduls und werden von `test/test_coverage.py` als ungültig gemeldet.
- `fehler` (optional): beschreibt die Distraktoren, `fehler[i]` gehört zu `antworten[i+1]`. Dient der Dokumentation/Selbstkontrolle beim Schreiben und kann später falsch-spezifisches Feedback speisen. Allgemeine Beschreibungen sind zulässig.
- `kurz` (optional, Boolean, Standard `true`): Die Testfragen bilden zugleich den Kurzfragen-Pool für Karteikarten, „Wo stehe ich?“ und Spiele (`docs/plattform/lernformate.md`, `docs/plattform/spiele.md`), dort gemischt über Lernbereiche. `"kurz": false` nimmt eine Frage aus diesem Pool; im Test-Modul und im Moodle-Export bleibt sie. Nur setzen, wenn sich die Frage nicht sinnvoll eigenständig formulieren lässt (Regel „Eigenständig verständlich“).


## Didaktische Regeln

- Single-Choice, genau 4 Optionen, genau 1 richtig.
- Keine Hilfsmittel (kein Taschenrechner, keine Formelsammlung); ca. 10–20 Sekunden pro Frage.
- **Eigenständig verständlich:** Jede Frage funktioniert ohne vorherige Fragen, Skript, Training oder Kenntnis ihrer Lernbereichszuordnung. Konkrete Angaben und Ereigniszuordnungen müssen in der Frage stehen; keine Verweise wie „in diesem Check“.
- Typische Fachnotation (auch RZ, ZE, m), Fachbegriffe und naheliegende Standardannahmen dürfen vorausgesetzt werden. Nur nötige Angaben ergänzen, keine langen Definitionen. Kontext-Checks prüfen übertragbare Teilkompetenzen statt die Erinnerung an eine konkrete Trainingsaufgabe.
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
- **Notation bilden (Umkehrrichtung):** „‚höchstens 4 Treffer' – welche Schreibweise passt?" → \\(P(X \\leq 4)\\) usw.
- **Formel-/Ansatzwahl:** „Welche Formel brauchst du zuerst, um m zu berechnen?"
- **Satzvervollständigung:** „Die notwendige Bedingung für eine Extremstelle lautet: …"
- **Aussage beurteilen:** „Welche Aussage ist richtig?" (oder: „Welche ist falsch?") – vier kurze Aussagen als Optionen.
- **Nächster Schritt:** „Du hast m berechnet. Was ist der nächste Schritt?"
- **Voraussetzung erkennen:** „Welche Bedingung muss erfüllt sein, damit X binomialverteilt ist?"
- **Plausibilität/Schätzen ohne Rechnung:** „Ohne zu rechnen: Welcher Wert kommt für \\(\\mu\\) in Frage?" – prüft Größenordnungsgefühl.
- **Begriff ↔ Definition zuordnen:** „Wie heißt die Stelle, an der der Graph die x-Achse schneidet?"

Die Liste ist offen – zulässig ist jede Frageart, die die Regeln oben erfüllt (atomar, ohne Hilfsmittel, ohne Grafik, in 10–20 s beantwortbar).

## Moodle-Export

Konverter: `moodle/test_to_moodle.py` – liest alle JSON-Dateien und schreibt pro Check eine Moodle-XML nach `moodle/<gebiet>/<lernbereich>/<check_id>.xml` sowie pro Lernbereich `moodle/<gebiet>/<lernbereich>/alle_checks.xml`. Beide nutzen Fragetyp `multichoice`, `single=true`, `shuffleanswers=true`, Fragenname `<check_id>-NN` und Kategoriepfad `$course$/<gebiet>/<lernbereich>/<check_id>`. Die `fehler`-Einträge werden als falsch-spezifisches Antwort-Feedback übernommen. Vorlage für die XML-Parameter: `moodle/gebiet__lernbereich__01.xml`.

Aufruf: `python moodle/test_to_moodle.py`
