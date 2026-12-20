# Konventionen und Glossar

## LaTeX/MathJax-Konvention
- Syntax:
	- Allgemein: Inline `$...$`, Display `$$...$$`, Komma mit geschweiften Klammern `{,}`, z.B. `$0{,}5$`
	- JSON-Dateien: Escapen, zum Beispiel inline in JSON-String: `"Die Formel ist $ p=\\frac{k}{n} $"`
	- bei Replacement-Strings keine geschweiften Klammern für Kommas verwenden, keine $-Zeichen, richtig ist zB. `"{1:NUMERICAL:=0,1461:0,0001}"`
- Reiner Text:
	keine geschweiften Klammern für Kommas verwenden, z.B. `0,5` statt `0{,}5`.
- Terme: Koeffizient 1 weglassen (`t` statt `1t`), Klammern nur um mehrgliedrige Faktoren (`1{,}5te^{-0{,}1t}`, aber `(t+2)e^{-t}`).



## Glossar

- **Benutzer:** Authentifizierte Identität aus dem Auth-System; besitzt eine persönliche Auswahl und Zustände.
- **Profil:** Anwendungsseitige Ergänzung zur Auth-Identität, z. B. Anzeigename oder interne Rolleninformation.
- **Session / Auswahl:** Check-Auswahl eines Benutzers in Meine Checks: Lernbereiche ohne abgewählte Checks, dazu Name und optionaler Zieltermin; höchstens eine aktive je Benutzer.
- **Lernaktivität:** Persistierbare Nutzeraktion im Kontext eines Moduls (Ereignis in `user_activity_events`).
- **Thema:** Plattformunabhängige fachliche Einheit aus `_data/themen.yml` (etwa in Lernbereichsgröße), v. a. zur Verschlagwortung von Musterprüfungen und zur Klausursteuerung.
- **Lernbereich:** Auf MatheChecks umgesetztes Thema (gleicher Slug in `_data/lernbereiche.yml`) mit Checks, Skript und Modulen.
- **Check:** Didaktische Einheit im Lernbereich; Primärbezug in Fortschrittsdaten.
- **Übersicht:** Einstiegsseite eines Lernbereichs (Ordner-URL): Checks mit allen Modulen, Navigationscharakter, ohne Stand je Check.
- **Modultyp:** `video`, `warmup`, `training`, `test`, `recall`, `feynman`, `skript`.
- **Kompetenz:** Textuelle Lernziel-Formulierung eines Checks („Ich kann …“), auf der Übersicht unter dem Schlagwort.
- **Aufgabensammlung:** Pool von Trainingsaufgaben zu einem Check (z. B. 20 Varianten).
- **Aufgabe:** Eine konkrete Aufgabe aus der Aufgabensammlung.
- **Frage:** Kleinste bewertete Einheit innerhalb einer Aufgabe.
- **Frage-Score:** Bewertung einer einzelnen prüfbaren Frage; `s = max(0, 1 − (n−1)·p)` über die Versuchszahl `n` mit Straffaktor `p`, oder `0` bei eingeblendeter Lösung.
- **Aufgaben-Score:** Mittelwert der Frage-Scores über alle prüfbaren Fragen einer abgeschlossenen Trainingsaufgabe.
- **Quote:** Nutzerbezogene, recency-gewichtete Kennzahl je Check aus den jüngsten Aufgaben-Scores (`Quote = Σ(d^age·s)/Σ(d^age)`); Lernbereich-, Auswahl- und Gesamt-Quote sind nur Sichtfilter über dieselbe Check-Quote. Read-Model, kein eigener Speicher.
- **XP:** Nutzerweite, nur wachsende Erfahrungspunkte. Training, Test und Warm-Up vergeben sie sofort je richtiger Teilantwort, Recall und Feynman sofort nach jeder KI-Auswertung (`award_xp`); `XP = Gewicht · Score · Faktor` mit Faktor für erstmals / mit Abstand wiederholt / gehäuft wiederholt. Nicht zu verwechseln mit dem Wiederholungslevel (`review_level`) der Quoten.
- **Stufe:** Aus den XP abgeleitete, rein symbolische Rangstufe. Schritt von Stufe `L` zu `L+1` = `xp.level_step · min(L, xp.level_ramp_levels)` XP (Standard: 40, 80, … bis Stufe 10, danach konstant 400).
- **Rolle:** Autorisierungsmerkmal eines Benutzers, z. B. `user` oder `admin`; im MVP möglichst klein halten.
- **Skript-Widget:** Interaktive Slider-gesteuerte Visualisierung im Skript (Include aus `_includes/widgets/`, Logik in `skript-visuals.js`).

**Kurzglossar (1-Zeiler, für Prompts)**
`Benutzer = Auth-Identität; Profil = anwendungsseitige Ergänzung zur Identität; Session/Auswahl = Check-Auswahl in Meine Checks mit Name und Zieltermin; Lernaktivität = persistierbare Modulaktion; Lernbereich = auf MatheChecks umgesetztes Thema; Thema = plattformunabhängige fachliche Einheit (themen.yml); Modultyp = start|kompetenzliste|video|warmup|training|test|recall|feynman|skript; Check = didaktische Einheit im Lernbereich; Kompetenz = Lernzieltext in der Kompetenzliste; Aufgabensammlung = Sammlung an Aufgaben pro Check; Aufgabe = konkrete Trainingsaufgabe aus der Aufgabensammlung; Frage = kleinste bewertete Einheit; Frage-Score = max(0,1−(n−1)·p) bzw. 0 bei eingeblendeter Lösung; Aufgaben-Score = Mittel der Frage-Scores; Quote = recency-gewichtete Check-Kennzahl als Read-Model, Lernbereich/Auswahl/Gesamt nur Sichtfilter; Rolle = Autorisierungsmerkmal; check_id = stabiler Primärschlüssel im Content und in Fortschrittsdaten.`
