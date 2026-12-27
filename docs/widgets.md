# Skript-Widgets

Interaktive Visualisierungen innerhalb von `skript.md`-Dateien.
Widgets werden per `{% include widgets/widget-*.html %}` eingebunden und über Slider/Checkboxen gesteuert.


## Dateien

| Schicht | Pfad | Rolle |
|---|---|---|
| **HTML** | `_includes/widgets/widget-*.html` | Markup (Slider, Labels, Plot-Container) |
| **CSS** | `assets/css/widgets.css` | Layout, Panel-Styling, Dark-Mode |
| **JS – Logik** | `assets/js/modules/skript-visuals.js` | Event-Handling, Slider → Figure-Builder → Plotly-Render |
| **JS – Visuals** | `assets/js/visuals/*.js` | Figure-Builder (Daten + Layout für Plotly) |
| **JS – Plotly** | `assets/js/visuals/plotly-defaults.js` | `plotlyRender()`, `themeTextColor()`, shared Defaults |


## Widgets

| Widget | Include | CSS-Selektor | Outputs |
|---|---|---|---|
| Histogramm binomial | `widget-histogramm-binomial.html` | `.hb-widget` | Einzel- und kumuliertes Histogramm |
| Baumdiagramm binomial | `widget-baumdiagramm-binomial.html` | `.bb-widget` | Baumdiagramm + Bernoulli-Formel |
| Baumdiagramme & Vierfeldertafel | `widget-baumdiagramme-vierfeldertafel.html` | `.bvt-widget` | 2 Baumdiagramme + Vierfeldertafel |
| Roulette | `widget-roulette.html` | `.roulette-widget` | Simulation + relative Häufigkeit |
| Monoalphabetische Substitution | `widget-monoalphabetische-substitution.html` | `.ms-widget` | Geheimtext + Häufigkeitsanalyse + Zuordnung |
| Lineare Funktionen | `widget-lineare-funktionen.html` | `.lf-widget` | Graph + Wertetabelle |
| h-Methode der Ableitung | `widget-h-methode-ableitung.html` | `.qhm-widget` | Graph von $f(x)=x^2$ + Sekante/Tangente + Differenzenquotient |
| Quadratische Funktionen | `widget-quadratische-funktionen.html` | `.qf-widget` | Graph mit markiertem Scheitelpunkt + Wertetabelle + Formel + Infozeile (Scheitelpunkt, Öffnung; Hinweis bei $a=0$). Parameter `form` (`nf`: Regler $a$, $b$, $c$, Standard; `spf`: Regler $a$, $d$, $e$ der Scheitelpunktform), Startwerte `a`, `b`, `c` bzw. `a`, `d`, `e`, `normalparabel` (`true`: $y=x^2$ gestrichelt zum Vergleich). `id` (Pflicht bei mehreren Widgets). Mehrere Instanzen je Seite möglich |
| Gauß-Schritte | `widget-gauss-schritte.html` | `.gauss-widget` | Matrix mit Schritt-für-Schritt-Umformungen (vor/zurück); Parameter `id`, `matrix`, `steps`, optional `split` (Spalten links vom Strich, Standard: alle außer der letzten, z. B. `2` für $(A\mid E)$) und `done` (Text nach dem letzten Schritt); kein Plotly |
| Regression erkennen | `widget-punktwolke-regression.html` | `.pr-widget` | Zufällige Punktewolke + verzögert eingeblendete Regressionsfunktion |
| Regression Minimierung | `widget-regression-minimierung.html` | `.rm-widget` | Feste Punktwolke + verstellbare Gerade + Residuen-Quadrate + Quadratsumme (SSE) |
| Tilgungsplan | `widget-tilgungsplan.html` | `.tp-widget` | Annuitätenformel mit Werten + vollständiger Tilgungsplan (zeilenweise auf Cent gerundet, Rundungsdifferenz) + gestapeltes Balkendiagramm Zinsen/Tilgung; läuft auch ohne Plotly (nur Tabelle) |
| Herleitung Zinseszinsformel | `widget-zinseszins-herleitung.html` | `.zzh-widget` | Inline-SVG-Zeitstrahl (Kapital je Jahr, Zinsen mit Rechenweg, Zinsfaktor-Bögen, Sammelbogen $q^n$) + MathJax-Herleitung $K_1 \to K_n$; kein Plotly |
| Gesamtabsatz | `widget-gesamtabsatz.html` | `.ga-widget` | Absatzrate $a(t)$ mit Fläche auf $[t_1;t_2]$ (optional Monatsbalken, Durchschnittsrechteck) + kumulierte Absatzfunktion $A(t)$ mit Differenz $A(t_2)-A(t_1)$ + MathJax-Infoblock; Parameter `term` (math.js, Variable `t`), `tmax`, `t1`, `t2`, `fname`, `einheit_y`, `einheit_flaeche`, `zeiteinheit`, `xachse`, `yachse` (optional `titel`, `titel_kumuliert`, `yachse_kumuliert`, `balken_label`) |
| Abschöpfung der Konsumentenrente | `widget-abschoepfung.html` | `.ab-widget` | Slider für Teilmarktmenge $x_2$ (Werte $x_2$, $p_2$, $A$) + Menge-Preis-Diagramm ($p_N$, $p_A$, KR2, KR1, schraffierter abgeschöpfter Betrag, Hilfslinien $x_2/p_2$, $x_G/p_G$) + Zielfunktion $A(x_2)=x_2\cdot(p_N(x_2)-p_G)$ mit aktuellem Punkt, optional Maximum (Checkbox) + MathJax-Infoblock; $x_G$, $p_G$ und Maximum numerisch; Parameter `id`, `term_n`, `term_a` (math.js, Variable `x`), `xmax`, `ymax`, `start_x2`, `xachse`, `yachse` (optional `einheit_x`, `einheit_p`, `einheit_a`, `titel`, `titel_ziel`, `xachse_ziel`, `yachse_ziel`) |
| Marktgleichgewicht (linear) | `widget-marktgleichgewicht.html` | `.mg-widget` | Regler Höchstpreis, Sättigungsmenge, Mindestangebotspreis, Steigung von $p_A$ (lineare $p_N$, $p_A$), optional festgelegter Preis $P$ (`preis="true"`) mit $x_N$, $x_A$ und markiertem Überschuss auf der Preislinie; Graph mit Marktgleichgewicht, Hilfslinien $x_G/p_G$, optional Umsatzrechteck (Checkbox; bei Preis $P$ der tatsächlich realisierte Umsatz $P\cdot\min(x_N,x_A)$, der Gleichgewichtsumsatz nur als blasser Schleier); Infoblock mit $x_G$, $p_G$, Umsatz, Art und Höhe des Überschusses; ohne Gleichgewicht (Mindestangebotspreis ≥ Höchstpreis) Hinweis. Parameter `id` (Pflicht bei mehreren Widgets), `ph`, `xs`, `pm`, `m`, `preis`, `start_p`, `umsatz` (`true`/`false`), `xmax`, `ymax` (Reglerbereiche werden daraus abgeleitet), optional `einheit_x` (Standard ME), `einheit_p` (GE/ME), `einheit_u` (GE), `xachse`, `yachse`, `titel`. Builder `marktgleichgewicht.js` |
| Ökonomische Funktionen | `widget-oekonomische-funktionen.html` | `.of-widget` | Umschalter Angebotspolypol/-monopol (Radio), Regler Marktpreis + Kapazitätsgrenze bzw. Höchstpreis + Sättigungsmenge, optional Fixkosten, Menge $x$; Graph von $E$, $K$, $G$, $p$ mit Abstandsbalken $E(x)-K(x)$ (grün/rot) und gestricheltem $G(x)$, optional Gewinnzone, Cournotscher Punkt (nur Monopol, Punkt auf $p$ mit Hilfslinie) und markierte Kennzahlen + Kennzahlenliste ($x_w$, $x_{GS}$, $x_{GG}$, $x_{Gmax}$, $G_{max}$, Preis-/Erlöskennzahlen, Randmaximum an der Kapazitätsgrenze); Werte live in GE/ME. Parameter `id` (Pflicht bei mehreren Widgets), `marktform` (`polypol`/`monopol`), `umschalten`, `fixkosten`, `kennzahlen`, `gewinnzone`, `cournot`, `grenz` (`true`/`false`; `grenz` zeigt ein zweites Diagramm „Grenzgrößen in GE/ME“ mit $E'$, $K'$ und Grenzgewinn-Balken), optional `ygrenz_min_polypol`, `ygrenz_max_polypol`, `ygrenz_min_monopol`, `ygrenz_max_monopol`, `preis`, `kapazitaet`, `ph`, `sm`, `kf`, `k3`, `k2`, `k1`, `menge`, optional `ymin_polypol`, `ymax_polypol`, `ymin_monopol`, `ymax_monopol`. Builder `oekonomische-funktionen.js` |
| Hypothesentest | `widget-hypothesentest.html` | `.ht-widget` | Zwei Histogramme gleicher Skala: $B(n;p_0)$ mit rot markiertem Ablehnungsbereich (Fehler 1. Art) und $B(n;p_1)$ mit orange markiertem Annahmebereich (Fehler 2. Art), gestrichelte Grenze, Infoblock mit Ablehnungsbereich, $\alpha$ und $\beta$; Regler $n$, $k$, $p_1$. Parameter `id` (Pflicht bei mehreren Widgets), `n`, `p0`, `p1`, `k`, `seite` (`rechts`: $\{k,\ldots,n\}$, `links`: $\{0,\ldots,k\}$), optional `nmin`, `nmax`. Builder `hypothesentest.js` (Binomialverteilung über Logarithmen, stabil für große $n$) |
| Venn-Diagramm | `widget-venn.html` | `.venn-widget` | Venn-Diagramm mit vier Teilflächen: Hover zeigt Ereignis (symbolisch + Text), Antippen markiert Flächen und zeigt alle gleichwertigen Schreibweisen der Auswahl, „Neuer Auftrag“ fragt eine zufällige Fläche ab; optional `markiert` (Startauswahl). Builder `venn.js` |
| Gesetz der großen Zahlen | `widget-gesetz-grosse-zahlen.html` | `.ggz-widget` | Versuchsreihen simulieren (+10/+100/+1000, bis 10 000 je Reihe, bis zu 5 Reihen, ältere grau) + Verlauf der relativen Häufigkeit über $n$ (logarithmische Achse) + optional Wahrscheinlichkeit als rote Linie + Infoblock (Treffer, $h_n$, $n\cdot p$, absolute und relative Abweichung); Experimente Münze, Würfel, Reißzwecke (Wahrscheinlichkeit je Seitenaufruf zufällig zwischen 0,55 und 0,70, zunächst verdeckt). Parameter `id` (Pflicht bei mehreren Widgets), `experiment` (`muenze`/`wuerfel`/`reisszwecke`). Builder `gesetz-grosse-zahlen.js` |


## HTML-Struktur

Jedes Widget folgt demselben Aufbau:

```html
<div class="skript-widget [skript-widget--aside] <prefix>-widget">
    <div class="widget-controls">
        <div class="widget-row">
            <label>… <span class="<prefix>-wert"></span></label>
            <input type="range" class="<prefix>-slider" …>
        </div>
        <!-- weitere widget-row / widget-row--center / widget-row--label / widget-info -->
    </div>

    <div class="widget-outputs">
        <div class="<prefix>-plot diagramm"></div>
        <!-- ggf. weitere Outputs (Tabelle, zweiter Plot) -->
    </div>
</div>
```

### CSS-Klassen

| Klasse | Funktion |
|---|---|
| `.skript-widget` | Flex-Container (column), Margin, Gap |
| `.skript-widget--aside` | Ab 820 px Breite der Inhaltsspalte: Controls links, Outputs rechts (row) |
| `.widget-controls` | Panel mit Rand auf `--bg`, höchstens 35rem breit |
| `.widget-row` | Zeile: Label + Slider, space-between |
| `.widget-row--center` | Zentrierter Inhalt (z. B. Formelausgabe) |
| `.widget-row--label` | Reine Textzeile, `--text-dim` |
| `.widget-info` | Info-Block unter den Slidern |
| `.widget-outputs` | Flex-Wrap für Diagramme/Tabellen |
| `.widget-actions` | Reihe der Knöpfe; Knöpfe selbst sind `.knopf` (`knopf.css`) |
| `.diagramm` | Plotly-Container (max-width: 600px) |

### Modifier-Konventionen

- `--aside`: Nur für Widgets verwenden, bei denen Controls + Outputs nebeneinander sinnvoll sind (z. B. `bb-widget`, `lf-widget`).
- Widget-spezifische Overrides über den Widget-Selektor (z. B. `.bb-widget .diagramm { max-width: 800px }`).


## JS-Architektur

### Figure-Builder (`assets/js/visuals/`)

Reine Funktionen: Eingabe-Parameter → `{ data, layout }` Objekt.
Kein DOM-Zugriff, kein Plotly-Aufruf.

Beispiele:
- `buildHistogrammEinzelnFigure({ n, p, a, b, titel, autoY })`
- `buildBaumdiagrammBinomialFigure({ n, p, k })`
- `buildGraphFigure({ funktionen, punkte, flaechen, … })`

### plotlyRender (`plotly-defaults.js`)

Wrapper um `Plotly.newPlot()`. Merged automatisch:
- Transparenter Hintergrund
- `dragmode: false`, Toolbar ausgeblendet
- Schriftfarbe aus `themeTextColor()` (liest CSS `--text`)
- Achsen-Defaults (tickfont, titlefont, gridcolor, zerolinecolor)
- Touch-Scroll-Fix (verhindert Scroll-Blocking auf Mobilgeräten)

### skript-visuals.js

Einstiegspunkt: `initSkriptVisuals(root)`.
- Findet alle Widget-Container via CSS-Klasse (`.hb-widget`, `.lf-widget`, …)
- Bindet Slider-Events → ruft Figure-Builder → `plotlyRender()`
- Findet auch statische Plotly-Blöcke (`.histogramm-einzel-auto`, …) und rendert sie
- Baumdiagramme: `baumdiagramm.html` (`.baumdiagramm-auto`, Baum mit A und B), `baumdiagramm-allgemein.html` (`.baumdiagramm-allgemein-auto`, Kurzschreibweise) und das Widget `.bvt-widget` nutzen dasselbe HTML-Modul wie Training und Warm-Up (`buildAbBaum`, `buildBaum` in `assets/js/visuals/baumdiagramm.js`, Geometrie und Klassen `aufgaben/runtime/baum.css`), kein Plotly. Ausnahme: Bernoulli-Baum `.bb-widget` (bis 1024 Pfade, Plotly)
- Statisches Venn-Diagramm `venn.html` (`.venn-auto` → `buildVennFigure`): `markiert` = Teilflächen `a` ($A\cap\overline{B}$), `ab` ($A\cap B$), `b` ($\overline{A}\cap B$), `n` ($\overline{A}\cap\overline{B}$), kommagetrennt, z. B. `markiert="a,b"`; optional `label_a`, `label_b`, `label_x`, `titel`. Dieselben Schlüssel nutzt der Aufgaben-Spec-Typ `venn`
- Statischer Graph `graph.html` (`.graph-auto` → `buildGraphFigure`): Parameter `funktionen`, `punkte`, `flaechen`, `hilfslinien`, `titel`, `xachse`, `yachse`, `xmin`, `xmax`, `ymin`, `ymax`, `xdtick`/`ydtick` (festes Gitter ab 0) nur als Ausnahme nach `docs/inhalte.md`, „Gitter“


## Dark-Mode

- CSS-Variablen (`--text`, `--panel-solid`, `--border`, `--surface-hi`) werden per `.light`-Klasse auf `<html>` umgeschaltet.
- `themeTextColor()` liest `--text` zur Renderzeit.
- Theme-Toggle löst `location.reload()` aus, damit Plotly-Farben neu berechnet werden.


## Zahlen in Widgets

- Text: `zahlText(wert, stellen)`; Formeln: `zahlFormel(wert, stellen)` (setzt `{,}` und `\,`); gerundete Ergebnisse: `gleichFormel(wert)` liefert `=` oder `\approx` dazu. Alle in `skript-visuals.js`, kein eigenes `toFixed(…).replace(…)`.
- Geraden: `geradengleichung(m, b)` lässt Koeffizient 1 und „+ 0“ weg.
- Diagramme: Komma, Tausendergruppen und ausgeschriebene Zahlen (50 000 statt 50k) setzt `plotlyRender()`; keine eigenen `separators`.

## Neues Widget anlegen

1. HTML-Include in `_includes/widgets/widget-<name>.html` mit Standard-Markup (s. o.)
2. Figure-Builder in `assets/js/visuals/<name>.js` – exportiert eine `build*Figure()`-Funktion
3. Handler-Block in `skript-visuals.js`: Container suchen, Slider-Events binden, Builder + `plotlyRender()` aufrufen
4. Falls nötig: Widget-spezifisches CSS in `widgets.css` unter den gemeinsamen Teilen
5. In `skript.md` einbinden: `{% include widgets/widget-<name>.html %}`

