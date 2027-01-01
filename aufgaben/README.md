# Aufgabengenerator

Modulares Python-Projekt zur Erzeugung und Verwaltung von JSON-Aufgabensammlungen für die MatheChecks-Lernplattform (Analysis, Stochastik u. a.).

## Ordnerstruktur

```
aufgaben/
├── cli.py                  # CLI für Einzel-, Batch- und Validierungsbefehle
├── run.py                  # Kurzskript: python aufgaben/run.py [filter]
├── project_config.json     # Zentrale Konfiguration: jobs + static
├── core/
│   ├── models.py           # Datenmodell (Task, Frage, Antwort)
│   ├── io.py               # JSON-Schreib-Funktionen
│   ├── latex.py            # LaTeX-Formatierung von Funktionstermen
│   ├── placeholders.py     # Platzhalter-Auflösung (Plotly etc.)
│   ├── tolerances.py       # Rundungs- und Toleranzregeln
│   ├── typografie.py       # Geschützte Leerzeichen (Zahl–Einheit, Tausender, z. B.), beim Export angewandt
│   └── validation.py       # Batch-Plausibilitätsprüfung
├── generators/
│   ├── base.py             # Abstrakte Basisklasse TaskGenerator
│   ├── registry.py         # Auto-Discovery aller Generatoren
│   ├── analysis/           # Generatoren für Analysis
│   ├── stochastik/         # Generatoren für Stochastik
│   ├── lineare_algebra/    # Generatoren für Lineare Algebra (mehrstufige_produktionsprozesse/szenarien.py: 20 Sachkontexte, Güter und Matrizen nach Kontext benannt)
│   └── finanzmathematik/   # Generatoren für Finanzmathematik (shared.py: Formeln/Formatierung, szenarien.py: 20 Textszenarien)
├── exports/
│   └── json/               # Ausgabeverzeichnis (gebiet/lernbereich/sammlung.json)
├── runtime/                # JS und CSS für die Website (task-render.js, task-visuals.js, auswahl.js; aufgabe.css, feld.css, baum.css)
└── tools/
    └── validate_binomial_semantics.py
```

## Zentrale Konfiguration: `project_config.json`

`project_config.json` ist die **einzige Quelle** für die Zuordnung von Aufgabensammlungen zu Gebieten und Lernbereichen. Es gibt zwei Arten von Einträgen:

### Jobs (generierte Sammlungen)

Jeder Job verknüpft einen Generator mit einem oder mehreren Ausgabezielen (`targets`):

```json
{
  "defaults": {
    "count": 20,
    "outputDir": "aufgaben/exports/json",
    "questionOrder": "fixed"
  },
  "jobs": [
    {
      "generator": "analysis.regression",
      "seed": 42,
      "targets": [
        {
          "gebiet": "analysis",
          "lernbereich": "regression",
          "sammlung": "regression",
          "questionOrder": "shuffle"
        }
      ]
    }
  ]
}
```

Beim Batch-Lauf erzeugt jeder Job eine JSON-Datei unter:  
`aufgaben/exports/json/<gebiet>/<lernbereich>/<sammlung>.json`

### Static (handgepflegte Sammlungen)

Sammlungen, die nicht durch einen Generator erzeugt werden, sondern manuell erstellt und gepflegt sind:

```json
{
  "static": [
    {
      "gebiet": "analysis",
      "lernbereich": "ertragsgesetzliche-kostenfunktionen",
      "sammlung": "nachweis"
    }
  ]
}
```

Static-Einträge liegen als JSON-Dateien im gleichen Verzeichnisschema.  
Solange sie in `project_config.json` registriert sind, gelten sie beim Abgleich nicht als verwaist.

### Verwaiste Dateien

Nach einem vollständigen Batch-Lauf (ohne `--filter`) meldet die CLI alle JSON-Dateien in `exports/json/`, die **weder** einem Job-Target **noch** einem Static-Eintrag entsprechen (`HINWEIS: … nicht in project_config.json gelistet`). Gelöscht wird nichts automatisch: Gemeldete Dateien von Hand prüfen und entfernen oder als Static-Eintrag registrieren.

## Bezug zu `checks.json`

`checks.json` ist die zentrale Kompetenzliste der Website. Jeder Eintrag dort verweist über `Sammlung` auf den Dateinamen einer Aufgabensammlung (ohne `.json`).  
Die Kette ist:

```
checks.json  →  Sammlung: "regression"
                         ↓
project_config.json  →  targets[].sammlung: "regression"
                         ↓
aufgaben/exports/json/analysis/regression/regression.json
```

`checks.json` bestimmt, welche Sammlungen die Website verwendet.  
`project_config.json` bestimmt, welche Sammlungen erzeugt bzw. vorgehalten werden.  
Beide müssen konsistent sein.

## CLI

### Batch (empfohlen)

Alle Jobs ausführen:

```bash
python -m aufgaben.cli batch --config aufgaben/project_config.json
```

Oder kürzer über das Hilfsskript:

```bash
python aufgaben/run.py
```

Mit Filter (nur passende Jobs):

```bash
python aufgaben/run.py binomial
python -m aufgaben.cli batch --config aufgaben/project_config.json --filter e2k3
```

Bei Verwendung von `--filter` entfällt dieser Abgleich.

### Einzelgenerator

```bash
python -m aufgaben.cli generate analysis.regression --count 20 --seed 42
```

### Verfügbare Generatoren auflisten

```bash
python -m aufgaben.cli list
```

### Binomial-Semantik prüfen

```bash
python -m aufgaben.cli validate-binomial
```

## Aufgabenauswahl und Fragen-Reihenfolge

### Zwei unabhängige Zufallsebenen

1. **Aufgabenauswahl (Sammlung → Aufgabe):**  
   Jede Sammlung enthält in der Regel ~20 Aufgaben. Das Frontend wählt bei jeder Anzeige zufällig eine davon aus (bzw. beim Reload eine andere). Das ist **immer** der Fall und unabhängig von `questionOrder`.

2. **Fragen-Reihenfolge (innerhalb einer Aufgabe):**  
  Jede Aufgabe hat ein Array `fragen` mit zugehörigem Array `antworten`. Ob diese Paare bei der Anzeige permutiert werden, steuert `questionOrder` in `checks.json`:
   - `"fixed"` – Reihenfolge wie im Generator bzw. in der JSON-Datei definiert.
   - `"shuffle"` – Frage-Antwort-Paare werden bei jedem Rendern zufällig permutiert (Fisher-Yates).

### Wo wird was entschieden?

| Aspekt | Quelle | Ort |
|---|---|---|
| Aufgabenauswahl (welche der ~20) | Frontend | `assets/js/modules/training.js` |
| Fragen-Reihenfolge | `questionOrder` in `checks.json` | Frontend (`training.js`) |
| Aufgabenerzeugung | Generatoren / statische JSON | `aufgaben/` (CLI) |

### Regeln

- Generatoren erzeugen Aufgaben **immer in fester Reihenfolge** – kein Shuffling in der CLI oder in Generatoren.
- `questionOrder` wird ausschließlich in `checks.json` pro Check-Eintrag gesetzt.
- Das Frontend liest `questionOrder` aus den Check-Daten und shuffelt die Fragen/Antworten nur bei `"shuffle"`.

## Neuen Generator anlegen

1. Neue Klasse in `aufgaben/generators/<bereich>/...` von `TaskGenerator` ableiten.
2. `generator_key` setzen (z. B. `analysis.nullstellen.linear`).
3. Job mit `targets` in `project_config.json` ergänzen.
4. Passenden Eintrag in `_data/checks.json` anlegen (mit übereinstimmender `Sammlung`).

## Neue statische Sammlung anlegen

1. JSON-Datei manuell unter `aufgaben/exports/json/<gebiet>/<lernbereich>/<sammlung>.json` ablegen.
2. Eintrag in `project_config.json` unter `"static"` hinzufügen.
3. Passenden Eintrag in `_data/checks.json` anlegen.

## Moodle-XML-Export

Der Export läuft nicht mehr über den Generator: Die Test-Aktivität (`test/`) wird per `moodle/test_to_moodle.py` in Moodle-XMLs konvertiert (siehe `test/README.md`).

## Visuals (Hybrid)

Optional kann eine Aufgabe ein zusätzliches Feld `visual` enthalten. Das kanonische Aufgaben-JSON bleibt dabei bildfrei und kann stattdessen eine Spezifikation für die Web-Darstellung tragen.

Beispiel:

```json
{
	"einleitung": "...",
	"fragen": ["..."],
	"antworten": ["{1:NUMERICAL:=...}"],
	"visual": {
		"type": "plot",
		"spec": {
			"functions": ["E", "K", "G"],
			"xRange": [0, 80]
		}
	}
}
```

Wenn `visual.spec` vorhanden ist, rendert `runtime/task-visuals.js` das Diagramm clientseitig auf der Website.

### Visuelle Spec-Typen (`visual.spec.type`)

Eigene kompakte Spec-Typen sind gegenüber rohen `"plotly"`-Trace-Arrays bevorzugt:

| Typ | Beschreibung |
|---|---|
| `cost-curves` | Grenzkosten-, Stückkosten-, variable Stückkostenfunktion (K3-Polynom) |
| `market-curves` | Einfaches lineares Marktdiagramm |
| `market-equilibrium` | Marktgleichgewicht mit variablen Funktionstypen (linear/quadratisch/exp); `p_N` endet bei `satX`. Achsentitel aus `spec.layout` werden übernommen (Achsen tief gemischt) |
| `market-abschoepfung` | Abschöpfung durch einen Teilmarkt mit festem Preis: `params.price` (Teilmarktpreis P), `params.xP` (Menge zu P), `eqX`, `eqP`, `maxX`, `maxY`; zeigt KR<sub>1</sub>, KR<sub>2</sub> und den grau schraffierten abgeschöpften Betrag (Rechteck zwischen p_G und P über [0; x_P]). Achsen nur mit x_G, p_G und dem Zahlenwert von P beschriftet (optimales x_2/p_2 wird nicht verraten) |
| `expression-curves` | Beliebige Terme (`curves[].term`, Variable z. B. `x`/`t`, `^` und `exp(...)` erlaubt, keine Exponentialschreibweise wie `1e-5`), plus `extraTraces` (z. B. Punkte) und freies `layout` (z. B. gestrichelte `shapes`). `dtick` nur als Ausnahme, das Gitter wählt das Frontend (`docs/inhalte.md`, „Gitter“). Genutzt u. a. für `renten-graphisch` und Produktlebenszyklus |
| `economic-curves` | Erlös-, Kosten-, Gewinnfunktion |
| `polynomial-curves` | Kurven aus `curves[]` mit eigenem `layout` |
| `linear-function`, `quadratic-function` | wie `polynomial-curves`, aber festes Koordinatensystem $[-8;8]^2$ mit Gitter 1 |
| `ab-tree` | Baumdiagramm mit zwei Ereignissen (vier Pfade) als HTML (`runtime/baum.css`, kein Plotly; Äste von Knoten zu Knoten, Feld bzw. gegebener Wert neben dem Ast): `pa`, `pba`, `pbna`, `givenSlots` (gegebene Werte), `felder` mit Schlüsseln `"1"`–`"10"` (1 $P(A)$, 2 $P(\overline{A})$, 3–6 zweite Stufe von oben, 7–10 Pfadenden von oben); Generator-Helfer `baum_vervollstaendigen` in `stochastik/methoden/shared.py` |
| `tree-choice` | Auswahl zwischen mehreren Baumdiagrammen: `options[]`, `labels[]` (HTML-Baum wie `ab-tree`, gleiche Stufen- und Zeilenzahl) |
| `baum` | Einzelnes allgemeines Baumdiagramm (HTML-Baum wie `ab-tree`, `assets/js/visuals/baumdiagramm.js`): `baum` (verschachtelt wie `Baum.to_spec()`, je Knoten `label`, optional `kante` und `ende` als Text); optional `verteilung` (wie `wkt-tabelle`: `ergebnisse`, `x`, `p`) als Verteilungstabelle unter dem Baum, Eingaben über `felder` |
| `binomial-histogramm-einzeln`, `binomial-histogramm-kumuliert` | Histogramm der Binomialverteilung: `n`, `p` |
| `verflechtungsdiagramm` | Verflechtungsdiagramm mehrstufiger Produktionsprozesse |
| `plotly` | Fallback: explizite Trace-Arrays mit x/y-Werten |
| `vft` | Vier-Felder-Tafel als DOM-Tabelle (kein Plotly): `slots` (Werte, Slot 1–8 wie im Generator-Docstring), `givenSlots` (gegeben), `felder` (Eingabe in der Zelle, siehe unten) |
| `venn` | Venn-Diagramm mit Ereignissen $A$, $B$ in $X$; `markiert` = Liste der markierten Teilflächen `a` ($A\cap\overline{B}$), `ab` ($A\cap B$), `b` ($\overline{A}\cap B$), `n` ($\overline{A}\cap\overline{B}$); Builder `assets/js/visuals/venn.js` (ohne Hover, verrät keine Lösung) |
| `wkt-tabelle` | Diskrete Wahrscheinlichkeitsverteilung (x-Zeile + P-Zeile, `null` = leere Zelle); optional `ergebnisse` (Kopfzeile „Ergebnis“ in Worten) und `felder` mit Schlüsseln `x<Spalte>`/`p<Spalte>` (ab 0) |
| `tabelle` | Allgemeine Datentabelle: `kopf` (Kopfzeile) und `zeilen` (Liste von Zeilen); mehrere Blöcke untereinander über `bloecke: [{kopf, zeilen}, …]` (z. B. Kosten je ME, ein Block je Produktionsstufe); ein Block ohne `kopf` beginnt eine eigene, abgesetzte Tabelle (z. B. Wertetabellen von $f$ und $g$). Texte dürfen LaTeX in `$…$` enthalten, Zahlen als Zahl oder Text. Schmale Spalten, daher nur für kurze Werte; `breit: true` für lange Werte wie Geldbeträge (Spalten nach Inhalt, breitere Eingabefelder, z. B. Tilgungsplan). `felder` mit Schlüsseln `z<Zeile>s<Spalte>` (Datenzeilen über alle Blöcke ab 0 gezählt, Spalte ab 0), Zelle `null` |

### Eingaben in der Darstellung (`visual.spec.felder`)

Eingabefelder können statt unter einer Teilaufgabe direkt in der Darstellung stehen, etwa in den Zellen einer Vier-Felder-Tafel. `felder` ordnet einem Feld der Darstellung den Index einer Antwort in `antworten` zu:

```json
"fragen": ["", "", ""],
"antworten": ["{1:NUMERICAL:=0,3658:0,0001}", "{1:NUMERICAL:=0,2394:0,0001}", "{1:NUMERICAL:=0,6200:0,0001}"],
"visual": {"type": "plot", "spec": {"type": "vft", "slots": {…}, "givenSlots": [2, 4, 6], "felder": {"1": 0, "3": 1, "5": 2}}}
```

- Die Darstellung setzt an jedes zugeordnete Feld einen Platz `<span class="feld-host" data-feld="…">`; `runtime/task-render.js` hängt dort die Eingabe ein. Antworten ohne Zuordnung erscheinen wie bisher als Teilaufgabe mit `fragen[i]`; Teilaufgaben und Darstellungsfelder lassen sich mischen.
- Keine Platzhalter (`---`) für gegebene Werte: `antworten` enthält nur die gesuchten Werte.
- Aufgaben mit `felder` werden nie gemischt (`questionOrder: shuffle` greift nicht), weil `felder` per Index verweist.
- Bisher unterstützt: `vft` (Felder 1–8), `ab-tree` (Felder 1–10), `wkt-tabelle` und `baum` mit `verteilung` (Felder `x0`, `p0`, `x1` …), `tabelle` (Felder `z0s1` …; Wertetabellen, Tilgungsplan). Weitere Darstellungen bekommen ihre Plätze nach demselben Muster.
- Tabellen in Aufgaben haben gleich breite Spalten (mit Eingaben so breit wie ein Feld; `breit`: erste Spalte schmal) und sind nur so breit wie ihre Spalten.
- Eine Aufgabe mit Eingaben in der Darstellung wird einspaltig angezeigt; verbleibende Teilaufgaben stehen unter der Darstellung (die Darstellung braucht die Breite).
- Steht eine Größe nicht als Zelle in der Darstellung (z. B. gefragt ist die Auszahlung, die Tabelle zeigt den Gewinn `20-e`), bleibt sie Teilaufgabe.
- Den Arbeitsauftrag für die Felder trägt das Feld `auftrag` (z. B. „Ergänze die fehlende Wahrscheinlichkeit in der Tabelle.“), nicht die Einleitung; `fragen[i]` bleibt für diese Antworten leer. Training und Feynman zeigen `auftrag` als erste Teilaufgabe (im Training ohne eigene Eingabe, im Feynman als eine Erklärfrage für alle Felder), das Arbeitsblatt hängt ihn an die Einleitung. `auftrag` ist nur zusammen mit `visual.spec.felder` erlaubt (`core/validation.py`).

Jede Eingabe zählt in der Quote gleich viel, egal wo sie steht (`docs/plattform/quoten.md`).

### Matrizen als Antwort (`matrix_eingabe`)

Ist eine Matrix oder ein Vektor gesucht, stehen die Felder als Matrix in Klammern in der Teilaufgabe, nicht als Buchstabenliste `a=`, `b=` …: `matrix_eingabe(name, zellen)` aus `core/placeholders.py` (in der Linearen Algebra über `matrix_antwort` bzw. `antwort_matrix`). Die Teilaufgabe nennt nur die Matrix („Berechne $ A \cdot B $.“), die Antwort zeigt `name =` und die Felder zeilenweise. So bleiben Teilaufgaben-Reihenfolge und mehrere Matrizen je Aufgabe erhalten. Auf schmalen Karten werden Matrizen ab drei Spalten mit schmaleren Feldern gezeigt; Einträge dort höchstens dreistellig halten.

### Lücken in der Bernoulli-Formel (`binom_eingabe`, `potenz_eingabe`)

`binom_eingabe(n_feld, k_feld)` setzt zwei Felder als Binomialkoeffizient übereinander, `potenz_eingabe(basis_feld, exponent)` ein Feld als Basis einer Potenz mit gegebenem Exponenten (`core/placeholders.py`, genutzt in `interpretation_parameter`). Exponenten sind nie Eingabefelder.

### Punkte und Intervalle als Antwort (`punkt_eingabe`, `eingabe_gruppe`)

Ist ein Punkt gesucht (Hochpunkt, Wendepunkt, Berührpunkt …), stehen die Felder an den Koordinaten: `punkt_eingabe(name, x_feld, y_feld)` aus `core/placeholders.py` ergibt $H(\square\mid\square)$. Allgemein fasst `eingabe_gruppe(inhalt)` mehrere Felder zu einer Einheit zusammen, etwa die beiden Grenzen eines Intervalls (`punkt_eingabe` nutzt sie). Intervalle stehen als „$I$: von … bis …“ ohne Klammern (`interval_field` in der Differentialrechnung), denn vorgedruckte Klammern verraten, wo $\pm\infty$ hingehört. Haben die Felder einer Gruppe die Option „existiert nicht“ (`numerical_opt`, Intervallgrenzen), zeigt das Training statt eines Häkchens je Feld ein einziges Häkchen rechts neben der Gruppe; es graut alle Felder der Gruppe aus (`verbindeEingabeGruppe` in `runtime/task-render.js`). So bleibt offen, ob Punkt oder Intervall existiert, ohne mehrere Häkchen je Antwort.

Neue Diagrammtypen erhalten einen eigenen Branch in `runtime/task-visuals.js` (`renderVisual` bzw. `buildPlotlyFigure` → `else if (specType === '...')`). Tabellendaten nie als HTML in `einleitung` hartcodieren, sondern als `visual` mit passendem `spec.type` übergeben.

### Parameter-Format für Funktionen in Specs

```json
{ "type": "linear",    "a": 1.5,  "b": 3.2 }
{ "type": "quadratic", "a": 0.03, "b": 0.15, "c": 2.0 }
{ "type": "exp",       "A": -18.5, "rate": 0.12, "c": 21.0 }
```

Alle Parameterwerte sind auf sinnvolle Dezimalstellen gerundet (max. 3–4 NKS).

## Namenskonventionen

### Sammlung-Namen (`sammlung` in `project_config.json`)

- Format: `kebab-case`
- Nur inhaltliche Bezeichnung, kein Gebiets- oder Lernbereichspräfix
- Beispiele: `kennzahlen-graphisch-allgemein`, `kennzahlen-rechnerisch-lqe`, `renten-graphisch`, `renten-bestimmung-prkr`, `abschoepfung-kr`

Der `sammlung`-Name bestimmt direkt den Dateinamen der JSON-Ausgabe (z. B. `kennzahlen-graphisch-allgemein.json`) sowie den Ablageordner unter `aufgaben/exports/json/<gebiet>/<lernbereich>/`.

## Toleranzregeln

- **Analysis:** Möglichst (Ausnahmen bei Steckbriefaufgaben) höchstens 2 zählende Stellen bei erzeugten Zufallszahlen.
  Richtig: `0,3` · `450` · `0,056` · `40` · `8`
  Falsch: `723` · `23,4` · `0,928` · `3,54`
- **Kein Zusatz „auf 4 NKS gerundet“** (2026-12-30): Einleitungen nennen keine Rundung; in der Stochastik gelten stillschweigend 4 Nachkommastellen (Toleranz 0,0001). Ausnahme: Die Stellenzahl gehört zur Frage („das kleinste $p$ mit zwei Nachkommastellen“). Die Abkürzung „NKS“ steht in keinem Text für Lernende.
- **Stochastik:** Gegebene Wahrscheinlichkeit mit höchstens 4 Nachkommastellen.
- **Finanzmathematik** (`aufgaben/core/tolerances.py`, Helfer `numerical_finanz_*` in `placeholders.py`):
  - Geldbeträge: relative Toleranz 0,1 % des Werts, mindestens 0,50 € (fängt Zwischenrundung von $q^n$ ab).
  - Zinssatz $p$: absolut 0,01 Prozentpunkte. Laufzeit $n$: absolut 0,05; nicht-ganzzahlige Laufzeiten werden unverändert als Lösung akzeptiert.
  - Tilgungsplan-Zellen und Rundungsdifferenz: absolut 0,01 (zeilenweise Rundung auf 2 Nachkommastellen, gerundete Werte werden weiterverwendet).
  - Im Aufgabentext ist der Zinssatz $p$ gegeben (z. B. 3,25 %), gerechnet wird mit $q = 1 + \frac{p}{100}$. Nur jährliche Verzinsung.
  - Innermathematische Checks: allgemeine Einleitung ohne Zahlen, pro gesuchter Größe eine Teilfrage mit eigenem Zahlensatz; vor-/nachschüssig zufällig.
  - Vermischte Sachaufgaben: Die Teilfragen sollen sich als eine Geschichte lesen. Vorbild `tilgungsrechnung/darlehen_sachaufgaben.py` (2026-12-20): Die Einleitung nennt Zweck und ein Angebot (Betrag, Zinssatz, Laufzeit), jede Teilfrage greift einen anderen Aspekt davon auf (Rate, Zinsen insgesamt, Restschuld, höhere Rate statt der vereinbarten, kleineres Budget). Name des Szenarios nicht in jeder Teilfrage wiederholen, Pronomen „es“ am Satzanfang meiden (Firmen). Reihenfolge der Teilfragen zufällig.
  - Teilfragen als Fragesätze („Wie hoch ist …?“), abweichend von „Arbeitsaufträge statt technischer Labels“ unten: so in allen Finanz-Generatoren, vorerst bewusst beibehalten (2026-12-20).
  - Textszenarien: gemeinsamer Pool (privat und Unternehmen) mit Betragsstufe pro Szenario; Beträge als Vielfache von 100/1 000/10 000 je Stufe.
- **Mehrstufige Produktionsprozesse** (`szenarien.py`): Formulierungen wie im Abitur. Güter heißen nach ihrer Gattung im Kontext (Anfangsbuchstabe und Nummer, z. B. Kunststoffe K1, K2), nicht R, Z, E; die Wörter Rohstoff, Zwischenprodukt, Endprodukt kommen nicht vor. Matrizen heißen nach dem Buchstabenpaar der Stufen (`KL`, `LS`, `KS`, analog zu `RZ`, `ZE`, `RE` im Skript). Mengen stehen im Fließtext („5 ME S1 und 10 ME S2“), Kosten je ME in einer Tabelle (`visual` `tabelle`), Antwortfelder sind nach den Gütern benannt. Jeder der 20 Kontexte kommt je Sammlung gleich oft vor.
- **Diagramme:**
  - Werte so wählen, dass Graphen ihr typisches Erscheinungsbild im Sachzusammenhang haben.
  - Gesuchte Werte müssen gut abgelesen werden können.
  - Standardtoleranz für Ableseaufgaben: ein Viertel der Schrittweite der jeweiligen Achse.

### Arbeitsaufträge statt technischer Labels

Teilfragen im Training sind **vollständige Arbeitsaufträge** mit Operator („Bestimme …“, „Berechne …“, „Gib … an“), keine Fragesätze. Keine formalen Variablen vor dem Eingabefeld. Für die Aufgabenstellungen der Beispiele (`beispiele/`) gilt dasselbe. Im Test (`test/`) und im Warm-Up sind dagegen Fragesätze üblich und erwünscht.

**Richtig**: `"Bestimme die maximale Höhe, die der Speer erreicht."`  
**Falsch**: `"Welche maximale Höhe erreicht der Speer?"`  
**Falsch**: `"Maximale Höhe (Scheitelpunkt): $ h(x_S) = $"`

**Richtig**: `"Gib an, welches Baumdiagramm (A, B, C oder D) zum Sachverhalt passt."`  
**Falsch**: `"Bestimme den Preis, bei dem der Gewinn maximal wird. $ p = $"`

## Formulierungen

### Hinweise bei Mehrdeutigkeit

Wenn die Antwort eine Sortierung oder Fallunterscheidung erfordert, den Hinweis in die Frage integrieren:

```python
_FRAGE = (
    "Gib die $ x $-Werte in aufsteigender Reihenfolge an. "
    "Bei nur einer Lösung: beide Felder füllen."
)
```
