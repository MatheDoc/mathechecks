# Sonderfälle der Musterprüfungen

Ergänzung zum Skill `pruefung-pdf-zu-md-konvertieren`: bekannte Besonderheiten einzelner Ordner und Jahrgänge. Neue Erkenntnisse hier knapp ergänzen.

- **Dateinamen-Suffixe sind ordnerabhängig:**
  - `nw allg gym` (`M_23_c_L_NT_GG.pdf`): `G`/`L` = Grundkurs/Leistungskurs. Eine Datei enthält
    je Aufgabe Aufgabenstellung **und** Modelllösung („Unterlagen für die Lehrkraft“).
  - `nw berufl gym wv lk|gk` (`mathe_wlk_wuv_abitur2025_ht_cas_s.pdf`): `_s`/`_l` =
    Schüler-/Lösungsdatei, `ohimi`/`cas` = Prüfungsteil A/B, `wlk`/`gk` = Kursart.
- **NW Gymnasium, Teil A:** Die Teilaufgaben einer Pflichtaufgabe mischen Themenbereiche (z. B. A1
  a–d Analysis, e–f LinAlg). Lösung: Split in `a1-analysis.md` und `a1-linalg.md`.
- **NW Gymnasium (`nw allg gym`) 2021–2023:** Eine PDF je Kurs und Termin (`HT`, Nachtermin `N1` bzw. Kopfzeile `NT`)
  mit Aufgabenstellung, Modelllösung und Bewertungsbogen je Aufgabe. Teil A (ohne Hilfsmittel) gibt es in drei
  Varianten A1–A3: Die Analysis-Teilaufgaben (LK a–d, GK a–c, je 5 BE) sind identisch; A1 ergänzt zwei
  Teilaufgaben Analytische Geometrie, A2 zwei Teilaufgaben Stochastik, A3 je eine davon. Identisches wird nur
  einmal übertragen (`a1-analysis.md`, `a1-linalg.md`, `a2-stochastik.md`, Dateiname über `datei` in der Spec).
  Die A3-Zuordnung steht nur als Tabelle in `_index.md`. Vor der Zuordnung die Varianten per Textvergleich
  prüfen: Welche A1-/A2-Teilaufgabe in A3 steckt, wechselt je Prüfung. Teil B (CAS): B1/B2 Analysis
  (LK 40, GK 35 BE), B3 Analytische Geometrie, B4 Stochastik, B5 „weitere (kurze) Analysisaufgabe“
  (LK je 25, GK je 20 BE). `gesamtpunkte` LK 120, GK 100 (Teil A + drei Aufgaben aus Teil B).
- **NW Gymnasium 2020:** Anderer Aufbau. Teil A ist eine einzige A1 ohne Varianten (a–d je 6 BE = 24: a–b
  Analysis, c Analytische Geometrie, d Stochastik). Sie steht in einer Datei `a1.md` mit `themenbereich`
  pro Teilaufgabe. Teil B: fünf Aufgaben je 40 BE (B1/B2 Analysis, B3 Vektorielle Geometrie, B4 Stochastik
  mit Schwerpunkt Matrizen, B5 Stochastik). `gesamtpunkte` laut Notenschlüssel: LK 144 (24 + 3 × 40), GK 104
  (24 + 2 × 40). GK- und LK-Aufgaben desselben Termins haben oft denselben Kontext, aber andere Teilaufgaben.
  Den Text nur dort übernehmen, wo er nachweislich wörtlich gleich ist.
- **Textextraktion und Betragsstriche:** `get_text()` verliert Betragsstriche (z. B. NW GK 2021 HT B1 a)(3):
  $|f(x)| < 0{,}1$ erschien als $f(x) < 0{,}1$). Eine scheinbare Unstimmigkeit im Erwartungshorizont daher
  immer erst am Seitenbild prüfen.
- **NW Gymnasium, Tools:** Die Tools liefen mit dem System-`python`, nicht mit `.venv`. Gerenderte Seiten heißen
  `seite-NN.png` (mit führender Null); `--clip` erwartet Punkt-Koordinaten (pt = px bei 110 dpi × 0,6545).
- **NW Berufliches Gymnasium WuV:** Teil A hat 4 Pflicht- und 4 Wahlaufgaben (2 aus 4), jede als
  eigene Datei. Die 5 Punkte Darstellungsleistung sind keiner Aufgabe zugeordnet; sie zählen nur
  in `gesamtpunkte` des Index.
- **NW Berufliches Gymnasium WuV 2023 (WLK):** Teil A hat nur 4 Pflichtaufgaben 1.1–1.4 (je 6 Punkte,
  keine Wahl), Teil B 3 Aufgaben mit je 32 Punkten (Summe 125 inkl. 5 Punkte Darstellung). Der
  Erwartungshorizont nutzt feinere Bewertungspositionen (z. B. `2.1.2.1`, `2.1.2.2`; bei Aufgabe 3.4
  das Label `3.4.1`). Diese werden je Teilaufgabe zusammengefasst, Einzelpunkte und AFB stehen in
  Klammern. Zierfotos ohne mathematischen Inhalt (Abbildungen 2–4) werden nicht übernommen.
- **NW Berufliches Gymnasium WuV 2023 (GK):** Dateiname `HT_cas_gtr`/`HT_ohimi` mit `_S`/`_L`. Teil A hat nur eine Pflichtaufgabe 1 (1.1
  Analysis 9, 1.2 Stochastik 6, 1.3 Lineare Algebra 6 Punkte = 21, keine Wahl), Teil B 3 Aufgaben je 28 Punkte (2 Analysis,
  3 Lineare Algebra, 4 Stochastik). `gesamtpunkte` = 110 (105 + 5 Darstellung), Arbeitszeit 225 Min. Aufgabe 1 ist in
  `a1-1`/`a1-2`/`a1-3` gesplittet. Die Lösungsgrafiken zu 1.1.3 und 2.2.2 liegen in Tabellenzeilen und brauchen `--clip`.
  Im Erwartungshorizont fehlt in 1.1.2 ein „= 0“ und in 4.3.1 steht „höchsten“ (unverändert mit Kommentar übernommen).
  Im Projekt-venv fehlte `.venv`; die Tools liefen mit dem System-`python` (pymupdf, pyyaml, jsonschema installiert).
- **NW Berufliches Gymnasium WuV 2022 (GK):** Dateiname `HT_cas_gtr`/`HT_ohimi` mit `_S`/`_L`. Aufbau wie 2023 (Teil A nur Aufgabe 1 mit 1.1–1.3 = 9/6/6 Punkte, Teil B 3 Aufgaben je 28 Punkte, `gesamtpunkte` 110), aber
  Reihenfolge anders: Teil A 1.1 Analysis, 1.2 Lineare Algebra, 1.3 Stochastik; Teil B Aufgabe 2 Analysis, 3 Stochastik, 4 Lineare Algebra.
  Die Vierfeldertafel (Anlage 1) ist als GFM-Tabelle übertragen, das Baumdiagramm in 3.1.1 als verschachtelte Liste (Dezimalpunkte der
  Abbildung als Komma). Nur Anlage 2 (2.1.3) und die Lösungsgrafik dazu sind Bilder (Lösung braucht `--clip`). Die Lösungstabelle zu 1.1.3 enthält
  „Gewinn Gewinn“ (Aufgabenstellung nach Schülerfassung), 2.2.2 schreibt „K‴(2)“ ohne Index $c$.
- **NW Berufliches Gymnasium WuV 2021 (GK):** Dateiname `HT_cas_gtr`/`HT_ohimi` mit `_S`/`_L`. Aufbau wie 2022 (Teil A nur Aufgabe 1 mit 1.1–1.3 = 9/6/6 Punkte, Teil B 3 Aufgaben je 28 Punkte, `gesamtpunkte` 110),
  Teil B aber Aufgabe 2 Analysis, 3 Lineare Algebra, 4 Stochastik. Bilder: Abbildung 1 (1.1), Anlage 1 (1.2.1), Anlage 2 (1.3) und das Lösungsverflechtungsdiagramm
  zu 1.2.1 (braucht `--clip`, Tabellenzeile); das Baumdiagramm im EH zu 1.3.1 ist als verschachtelte Liste übertragen. Schülerfassung 2.1.4 „konstanten Preis“, EH nur „Preis“.
- **Grafiken in Tabellenzeilen** (Erwartungshorizont) oder neben Tabellen/Fließtext/Fotos brauchen
  `figures.py crop … --clip`, da die automatische Bounding-Box sonst die ganze Tabelle bzw. das
  Foto mit erfasst.
- **NW Berufliches Gymnasium WuV 2024 (WLK):** Aufbau wie 2025 (Teil A 1.1–1.8, 4 Pflicht + 2 aus 4 Wahl;
  Teil B 3 Aufgaben je 30 Punkte), aber Reihenfolge Teil B: Aufgabe 2 Analysis, 3 Stochastik, 4 Lineare
  Algebra. Die Aufgabenstellung zu 4.2.4 steht im Schüler-PDF erst auf der letzten Seite. Teil-A-Aufgaben mit nur
  einer Teilaufgabe (1.3.1, 1.6.1, 1.7.1) bekommen trotzdem einen `teilaufgaben`-Eintrag. Das Label
  `3.3.1.` (mit Punkt) in der Aufgabenstellung wird als `3.3.1` geführt. Der Erwartungshorizont zu 4.2.4
  enthält vermutlich einen Tippfehler (0,3629 statt 0,3269 in $M^{24}$), der unverändert mit Kommentar
  übernommen wird. Leontief-Aufgaben (4.1.x) sind mit dem neuen Thema `leontief-modell` getaggt.
  Zierfotos (Schiff, Flasche, Rucksack, Brille) werden nicht übernommen.
- **NW Berufliches Gymnasium WuV 2022 (WLK):** Dateiname mit `oHiMi` statt `ohimi`. Aufbau wie 2023, aber
  Teil A mit gemischten Themenbereichen (1.1/1.2 Analysis, 1.3 Stochastik, 1.4 Lineare Algebra), Teil B
  Aufgabe 3 komplett Lineare Algebra (3.1 mehrstufige Produktion, 3.2 stochastische Matrizen, keine
  Aufteilung nötig). Der Erwartungshorizont fasst in 1.3.1 je zwei Behauptungen zu einer Bewertungsposition
  zusammen. Das Baumdiagramm (4.1.1) und das Übergangsdiagramm (3.2.1) sind Rasterbilder in Tabellenzeilen
  und brauchen manuelle Ausschnitte.
- **NW Berufliches Gymnasium WuV 2021 (WLK):** Aufbau wie 2022 (Teil A 1.1–1.4 je 6 Punkte, Teil B Aufgaben 2–4
  je 32 Punkte), aber Teil A in der Reihenfolge Analysis, Analysis, Lineare Algebra, Stochastik. Die Aussagen
  in 1.4 sind in der Schülerfassung nur als „Aussage 1–3“ nummeriert, die Labels 1.4.1–1.4.3 stammen aus dem
  Erwartungshorizont. Offensichtliche Fehler im Erwartungshorizont (1.1.1 „K(2) = 30“ statt 38, 1.2.1 „notw.
  Bed.: G_a(x) = 0“ statt G_a'(x) = 0) werden unverändert mit Kommentar übernommen. Anlage 1 (3.3.2), Übergangs-
  graph (3.1.1), Lösungsgrafik (3.3.2) und Baumdiagramm (4.3.1) sind Bilder in Tabellenzellen und brauchen
  manuelle `--clip`-Ausschnitte. Die PDFs sind zusätzlich als Seitenbilder im Chat verfügbar, ein Rendern entfällt.
- **NW Berufliches Gymnasium WuV 2024 (GK):** Aufbau wie 2025 (Teil A 1.1–1.7, 3 Pflicht + 2 aus 4 Wahl, je 5 Punkte;
  Teil B 3 Aufgaben je 25 Punkte), aber Reihenfolge Teil B: Aufgabe 2 Analysis, 3 Stochastik, 4 Lineare Algebra.
  Gewertet werden 105 Punkte (`gesamtpunkte`), die Summe der 10 Dateien ist 110. Im Erwartungshorizont zu 4.1.2
  steht „R₁–R₃“ statt „G₁–G₃“ (unverändert mit Kommentar übernommen). Das einfache Baumdiagramm in 1.2.1 ist
  als verschachtelte Liste übertragen. Die Aufgabenstellung 2.1 enthält das Wort „Grenzkostenkostenfunktion“
  (Originalwortlaut). Die Bewertungspositionen (z. B. `2.1.2.1`) sind je Teilaufgabe zusammengefasst.
- **GK-PDFs (`nw berufl gym wv gk`)** liegen teils nur als 1-Byte-Platzhalter vor (Google-Drive-Sync)
  und können nicht gelesen werden; vor der Konvertierung die Dateigröße prüfen.
- **Einfache Baumdiagramme** im Erwartungshorizont (nur Zahlenlabels) dürfen als Text übertragen
  werden. Dieser Fall wird in „Bekannte Lücken“ vermerkt.
- **NW Berufliches Gymnasium WuV 2020 (GK):** Aufbau wie 2021 (1.1 Analysis, 1.2 Lineare Algebra, 1.3 Stochastik; Teil B Aufgabe 2 Analysis,
  3 Lineare Algebra, 4 Stochastik), aber Teil A 3 × 6 = 18, Teil B 3 × 24 = 72, `gesamtpunkte` 95 inkl. 5 Darstellung, 180 Min. 2.1 und 2.3
  haben keine Unteraufgaben; 2.1.1 und 2.3.1–2.3.3 im Erwartungshorizont sind nur Bewertungspositionen.
- **NW Berufliches Gymnasium WuV 2020 (WLK, `HT` und `NST` = Nachschreibtermin, `termin: nach`):** Aufbau wie 2021 (`gesamtpunkte` 125), aber
  Arbeitszeit 255 Min. Im Haupttermin fehlt eine Einleitung 2.3 (auf 2.2.1 folgt 2.3.1). Im Nachschreibtermin heißt 2.1 im Erwartungshorizont
  2.1.1 (geführt als 2.1), eine Überschrift 3.1 fehlt. Simplextableaus sind GFM-Tabellen.
- **NI Gymnasium 2023–2025:** Je Prüfungsteil eine Aufgaben- und eine Lösungsdatei (2023 `…Lehrer`, ab 2024 `_EWH`), Rechnertyp CAS. Dateien
  `p1` …, `q1` …, `r1` … (ohne Hilfsmittel, je 5 BE) und `b1a`–`b3c` (Block 1 Analysis, 2 Stochastik, 3 Analytische Geometrie).
  Teil A: 2023 nur Pflicht (eA P1–P6, gA P1–P5); 2024/2025 eA P1–P4 und zwei aus Q1–Q6; 2024 gA P1–P3, eine aus Q1–Q3, eine aus R1–R3.
  Block 1/2/3 mit je 40/25/25 BE (eA 2023, 2024), 30/20/20 (eA 2025), 35/20/20 (gA). `gesamtpunkte` 120 (eA 2023, 2024), sonst 100.
  „Eine Aufgabe je Block“ steht nicht in den PDFs, folgt aber aus dem Bewertungsmaßstab; Termin und Bearbeitungszeit fehlen dort.
  Abbildungen stehen neben Fließtext oder in Tabellenzeilen: immer `--clip`. Im Erwartungshorizont 2024 gA zu 3B sind die Spalten AFB und BE 1 vertauscht.
- **Gegenprobe:** Wörter, Zahlen und Operatoren je Aufgabe zwischen `get_text()` (NFKC-normalisiert) und Markdown auszählen findet Auslassungen,
  aber keine falsch platzierten Exponenten oder Indizes; dafür zählt nur das Seitenbild.
- **IQB-Pool (`iqb`, 2026):** Aufgabensammlung, keine Prüfung. Je Niveau und Prüfungsteil ein Ordner (`ordner_slug: pool`, `id_zusatz: teil-a|teil-b`),
  je PDF eine Datei; `gesamtpunkte` ist nur die Summe der Sammlung. Die Kennung steht in der Fußzeile von Seite 1
  (`2026_M_erhoeht_A_AGLA(A1)_2_1` = Alternative, Aufgabengruppe, laufende Nummer) → `aufgabe: A AGLA(A1) 2 1`, `datei: agla-a1-2-1`.
  A1 = Matrizen, A2 = Analytische Geometrie; Gruppe 2 enthält AFB III. MMS wird als `cas` geführt.
  Gleiche Nummer bei WTR und MMS heißt nicht gleiche Aufgabe; wortgleiche Aufgaben unterscheiden sich oft im Erwartungshorizont. Nur bei
  völliger Gleichheit zusammenlegen (WTR-Datei, Zuordnung im Index). „AG/LA“ ohne (A1)/(A2) in der Kurzbeschreibung: Aufgabe kommt in beiden Alternativen vor.
  Abbildungen brauchen `--clip` (rechter Rand höchstens 501 pt); erscheinen sie als graue Fläche, hilft `--dpi 300`.
- **SH Berufliches Gymnasium 2020–2025 (`sh berufl gym`):** Je Jahr und Niveau eine Aufgaben-PDF und eine Lösungsskizze, meist ohne Textebene. Fünf
  Abschnitte (Wahlgebiete Analytische Geometrie, Lineare Algebra, Stochastik; Analysis 3 A und 3 B). Aufgabe 1 (ohne Hilfsmittel) beginnt in jedem Wahlgebiet
  mit denselben Analysis-Teilaufgaben (gA a–c, eA a–d): einmal als `a1-analysis`, der Rest als `a1-<gebiet>`. 2021–2023 gibt es Aufgabe 1 in den Fassungen A
  und B, die sich nur in der letzten Analysis-Teilaufgabe unterscheiden (`a1b-analysis`, 5 BE). `gesamtpunkte` 90 (gA) bzw. 120 (eA); `scaffold.py` trägt die
  Summe aller Dateien ein, also von Hand ändern. `cas` ist nur aus einzelnen Hinweisen erschlossen. AFB nennt die Lösungsskizze nur in einzelnen Jahrgängen
  (2025). Viele Abbildungen und Tabellen sind geschwärzt, die Lösungsskizzen enthalten viele Fehler: beides kommentieren.
- **SH Gymnasium 2020–2025 (`sh allg gym`):** Eine PDF je Jahr, trotz des Namens „Pruefungsaufgaben“ die Lehrkräftefassung mit amtlicher Lösung. HMF-Aufgaben je 5 P,
  danach Aufgaben zu 40 P (2024 auch 25 P, 2025 30 und 20 P); Analysis je mit und ohne CAS (`a1-analysis-cas`/`a1-analysis`), oft mit verschiedenem Inhalt. Der Bewertungsbogen wiederholt nur
  die HMF-Lösungen. Einzelne Seiten sind Bilder ohne Textebene. Das PDF nennt nur „Kernfach“: `niveau: erhoeht`, `niveau_original: kernfach`. `gesamtpunkte` 200
  (Summe je Rechnertyp, Auswahlregel fehlt); 2024 erschlossen 120, 2025 mit Auswahlbögen 150, Aufgaben dort doppelt abgedruckt (-S und -L).
- **BY Gymnasium 2020–2026:** Nur Aufgaben. Teil A und B je Gebiet in zwei Aufgabengruppen (`a-analysis-1`, `b-geometrie-2` …), der Fachausschuss wählt; für beide
  Gruppen gleiche Aufgaben nur einmal übertragen. `gesamtpunkte` 120 bis 2024, 100 ab 2025. 2026 einzelne Aufgaben A1–A10, B1–B6; neun davon stammen aus dem
  IQB-Pool 2026 und haben dessen amtliche Lösung.
- **BW Gymnasium 2020–2022:** Nur Aufgaben, ohne Hilfsmittel, Zeit und Auswahlregel. Halbe Verrechnungspunkte. Pflichtteil 2020 `p1`–`p8`, 2021/2022 zwei Sätze
  (`p<Satz>-<Nr>`); `gesamtpunkte` 60. Vektoren und einige Formeln sind Rasterbilder und fehlen in der Textebene.
- **ST Gymnasium 2022, 2023:** Nur Aufgaben. `oh`/`mh` = Teil 1 ohne, Teil 2 mit Hilfsmitteln, `gk`/`lk` = Niveau; Dateien mit „(1)“ = 2023. Teil 1 mit vier
  Pflichtaufgaben und 5.1–5.3 (gA eine, eA zwei wählen), `gesamtpunkte` 100 bzw. 120. Labels `1.1a`, Abschnitte als `### 1.1` (fett hält der Validator für ein Label).
- **HH Gymnasium 2023:** Nur Aufgaben, Scans ohne Textebene. `-2` im Dateinamen = CAS, `anageo`/`linalg` = Wahlschwerpunkt. Gleiche Seiten der Fassungen per
  Pixelvergleich finden und nur einmal übertragen, Zusammensetzung als Tabelle im Index. `gesamtpunkte` 100 (gA) bzw. 120 (eA).
- **NW Berufsfachschule, Fachhochschulreife (`nw berufsfachschule fhr wv`):** Kein Abitur. Aufgaben und Erwartungshorizont in einer PDF, genau ein AFB je Teilaufgabe.
  `schulform: berufsfachschule`, `niveau: fhr` (nicht `grundlegend`, sonst verfälscht es Auswertungen zum Grundkurs), `ordner_slug: bfs-wuv`, `themenbereich: finanzmathematik` möglich.
- **Vor eigenen Lösungen** immer jede PDF auf eine amtliche Lösung durchsehen, auch am Bild: Dateinamen täuschen (SH Gymnasium).
- **Geschützte Leerzeichen in Git Bash:** `$'\u00a0'` kann ein einzelnes Byte A0 schreiben (kein UTF-8, der Validator bricht ab). Sicher ist `\xc2\xa0`.
- **Parallel konvertieren:** Ein Subagent je Prüfung. `_inventar.json`, `themen.yml` und diese Datei nur zentral pflegen, den Validator am Ende
  einmal über alles laufen lassen.
