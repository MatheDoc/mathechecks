---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Graph einer Produktlebenszyklusfunktion interpretieren"
check_id: analysis__produktlebenszyklus__01
gebiet: analysis
lernbereich: produktlebenszyklus
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/produktlebenszyklus/arbeitsblatt/01-kennzahlen-graphisch-umsatz.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller bringt eine neue Spielkonsole auf den Markt. Wie sich der Absatz eines neuen Produkts im Lauf der Zeit entwickelt, beschreibt eine Produktlebenszyklusfunktion. Für die Spielkonsole erwartet die Marketingabteilung den monatlichen Absatz

$$
a(t)=(t^2+t-4)e^{-0{,}25t}+4
$$

Dabei ist $t$ die Zeit in Monaten seit der Markteinführung und $a(t)$ der Absatz in Mengeneinheiten pro Monat (ME/Monat); 1 ME entspricht 1 000 Konsolen.

{% include graph.html
   funktionen='[
    {"name":"a(t)", "term":"(x^2+x-4)*exp(-0.25*x)+4", "beschreibung":"monatlicher Absatz der Spielkonsole", "color":"#1f77b4", "beschriftung_x":24, "beschriftung_seite":"oben"}
   ]'
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=40
   ymin=0
   ymax=14
   xdtick=4
   ydtick=2
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Bei der Markteinführung werden noch keine Konsolen verkauft.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$a(4)\approx 9{,}89$ bedeutet: In den ersten vier Monaten werden insgesamt ca. 9 890 Konsolen verkauft.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Im ganzen ersten Jahr steigt der monatliche Absatz.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Langfristig geht der monatliche Absatz gegen null.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Was weißt du noch über Graphen? Verbinde jedes Merkmal mit seiner Bedeutung.

<table class="ab-zuordnung">
<tr><td>Hochpunkt&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Die Steigung nimmt ab.</td></tr>
<tr><td>Wendepunkt&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Die Funktionswerte nähern sich für große $t$ dem Wert $d$.</td></tr>
<tr><td>linksgekrümmt&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;größter Funktionswert in seiner Umgebung</td></tr>
<tr><td>rechtsgekrümmt&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Die Steigung ist dort am größten oder am kleinsten.</td></tr>
<tr><td>Asymptote $y=d$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Die Steigung nimmt zu.</td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Richtig: Der Graph beginnt im Ursprung, $a(0)=0$.
2. Falsch: $a(t)$ ist eine Rate. Vier Monate nach der Markteinführung werden ca. 9 890 Konsolen *pro Monat* verkauft.
3. Falsch: Der Graph steigt nur bis zum Hochpunkt bei $t=8$, danach sinkt der monatliche Absatz.
4. Falsch: Der Graph nähert sich der Geraden $y=4$. Langfristig werden ca. 4 000 Konsolen pro Monat verkauft.

b)

| Merkmal | Bedeutung |
|---|---|
| Hochpunkt | größter Funktionswert in seiner Umgebung |
| Wendepunkt | Die Steigung ist dort am größten oder am kleinsten. |
| linksgekrümmt | Die Steigung nimmt zu. |
| rechtsgekrümmt | Die Steigung nimmt ab. |
| Asymptote $y=d$ | Die Funktionswerte nähern sich für große $t$ dem Wert $d$. |

</div>
</section>

<div class="ab-info" markdown="1">
Der Funktionswert $a(t)$ ist kein Bestand, sondern eine **Rate**: der Absatz *pro Monat* zum Zeitpunkt $t$. Typisch für einen Produktlebenszyklus ist der Verlauf der Spielkonsole: Der Absatz steigt zunächst immer schneller, dann immer langsamer, erreicht ein Maximum und geht anschließend zurück. Die Wendepunkte und der Hochpunkt teilen den Verlauf in vier Phasen:

| Phase | Graph von $a$ | Verlauf des Absatzes |
|---|---|---|
| Einführung (bis zum 1. Wendepunkt, $t\approx 1{,}48$) | steigend, linksgekrümmt | steigt immer schneller (**progressiv**) |
| Wachstum (bis zum Hochpunkt, $t=8$) | steigend, rechtsgekrümmt | steigt immer langsamer (**degressiv**) |
| Sättigung (bis zum 2. Wendepunkt, $t\approx 13{,}52$) | fallend, rechtsgekrümmt | sinkt immer schneller |
| Rückgang | fallend, linksgekrümmt | sinkt immer langsamer |

Der Zyklus endet auf eine von zwei Arten: Entweder nähert sich der Absatz einem festen Wert, oder er sinkt auf null, und das Produkt wird vom Markt genommen (**Marktaustritt**). Statt des Absatzes in ME/Monat wird oft der **Umsatz** $u(t)$ in GE/Jahr betrachtet; die Deutung des Graphen bleibt dieselbe.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Absatz bei der Markteinführung:** $y$-Achsenabschnitt $a(0)$.
- **Zeitpunkt und Höhe des höchsten Absatzes:** Hochpunkt; seine Stelle ist der Zeitpunkt, sein Funktionswert die Höhe.
- **Stärkster Anstieg bzw. Rückgang:** Wendepunkte; gefragt ist der Zeitpunkt. **Randstellen beachten:** Ist der Graph schon bei $t=0$ rechtsgekrümmt, gibt es vor dem Hochpunkt keinen Wendepunkt, und der Absatz steigt bei der Markteinführung am stärksten.
- **Marktaustritt:** positive Nullstelle.
- **Langfristiger Absatz:** waagrechte Asymptote.
- **Antwort mit Einheit:** Zeitpunkte in Monaten (bzw. Jahren), Absatz in ME/Monat (bzw. Umsatz in GE/Jahr).
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Ein Smartphone-Hersteller bringt ein Nachfolgemodell heraus; viele Kunden haben es vorbestellt. Das Diagramm zeigt den monatlichen Absatz des Smartphones in ME/Monat ($t$ in Monaten seit der Markteinführung).

{% include graph.html
   funktionen='[
    {"name":"a(t)", "term":"(5*x+10)*exp(-0.25*x)+2", "beschreibung":"monatlicher Absatz des Smartphones", "color":"#1f77b4", "beschriftung_x":16, "beschriftung_seite":"oben"}
   ]'
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=32
   ymin=0
   ymax=16
   xdtick=4
   ydtick=2
%}

Vervollständige die Tabelle.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:30%">Kennzahl</th><th style="width:35%">Merkmal des Graphen</th><th style="width:35%">Ergebnis</th></tr></thead>
<tbody>
<tr><td>Absatz bei der Markteinführung</td><td>$y$-Achsenabschnitt: $a(0)=12$</td><td>12 ME/Monat</td></tr>
<tr><td>Zeitpunkt und Höhe des höchsten Absatzes</td><td>Hochpunkt bei ca. $(\luecke[15mm]\mid\luecke[15mm])$</td><td>ca. $\luecke[15mm]$ ME/Monat nach ca. $\luecke[15mm]$ Monaten</td></tr>
<tr><td>Zeitpunkt des stärksten Rückgangs</td><td></td><td></td></tr>
<tr><td>Zeitpunkt des stärksten Anstiegs</td><td></td><td></td></tr>
<tr><td>langfristiger Absatz</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Kennzahl | Merkmal des Graphen | Ergebnis |
|---|---|---|
| Zeitpunkt und Höhe des höchsten Absatzes | Hochpunkt bei ca. $(2\mid 14{,}1)$ | ca. 14,1 ME/Monat nach ca. 2 Monaten |
| Zeitpunkt des stärksten Rückgangs | Wendepunkt nach dem Hochpunkt, bei $t\approx 6$ | nach ca. 6 Monaten |
| Zeitpunkt des stärksten Anstiegs | Der Graph ist schon bei $t=0$ rechtsgekrümmt, vor dem Hochpunkt gibt es keinen Wendepunkt: Randstelle $t=0$ | bei der Markteinführung |
| langfristiger Absatz | waagrechte Asymptote $y=2$ | ca. 2 ME/Monat |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="15" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="15" markdown="1">
a) zweiter Wendepunkt: nach ca. 7,9 Jahren

b) $u(4)\approx 8{,}0$ GE/Jahr

c) degressiv: Der Graph ist zwischen dem ersten Wendepunkt ($t\approx 1{,}4$) und dem Hochpunkt rechtsgekrümmt.

d) waagrechte Asymptote $y=5{,}5$: ca. 5,5 GE/Jahr

e) Hochpunkt bei ca. $(4{,}7\mid 8{,}1)$: ca. 8,1 GE/Jahr

f) erster Wendepunkt: nach ca. 1,4 Jahren

g) $y$-Achsenabschnitt: $u(0)=5{,}5$ GE/Jahr

h) Hochpunkt: nach ca. 4,7 Jahren

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Ein Spielzeughersteller plant ein Trendspielzeug. Die Marketingabteilung erwartet für den monatlichen Absatz $a(t)$ in ME/Monat ($t$ in Monaten seit der Markteinführung) folgenden Verlauf:

- Bei der Markteinführung wird noch nichts abgesetzt.
- Der Absatz steigt zunächst progressiv, am stärksten nach etwa 1,5 Monaten.
- Nach 5 Monaten erreicht der Absatz mit 10 ME/Monat seinen höchsten Wert.
- Am stärksten geht der Absatz nach etwa 9 Monaten zurück.
- Nach 15 Monaten wird das Spielzeug vom Markt genommen.

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[]'
   titel="Absatz des Trendspielzeugs"
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=16
   ymin=0
   ymax=12
   xdtick=2
   ydtick=2
%}
</div>

a) Skizziere einen möglichen Graphen von $a$ in das Diagramm.

b) Gib den Zeitraum an, in dem der Absatz degressiv steigt, und den Zeitraum, in dem er immer schneller sinkt.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Ein möglicher Graph: Er beginnt im Ursprung, ist bis $t\approx 1{,}5$ linksgekrümmt, hat den Hochpunkt $(5\mid 10)$, den zweiten Wendepunkt bei $t\approx 9$ und endet mit der Nullstelle bei $t=15$.

{% include graph.html
   funktionen='[
    {"name":"a(t)", "term":"0.1792676*x^2*(15-x)*exp(-0.3*x)", "beschreibung":"möglicher Absatzverlauf", "color":"#1f77b4", "xmin":0, "xmax":15, "beschriftung_x":11, "beschriftung_seite":"rechts"}
   ]'
   titel="Absatz des Trendspielzeugs"
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=16
   ymin=0
   ymax=12
   xdtick=2
   ydtick=2
%}

b) Degressiv steigt der Absatz vom stärksten Anstieg bis zum höchsten Absatz, also von ca. 1,5 bis 5 Monaten. Immer schneller sinkt er vom höchsten Absatz bis zum stärksten Rückgang, also von 5 bis ca. 9 Monaten.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,2,2" data-titel="Aufgabe 5" data-zusatz="Woran hätte man am Graphen erkennen können, dass die Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Der Graph einer Absatzfunktion $a$ ($t$ in Monaten, $a(t)$ in ME/Monat) steigt bis zum Hochpunkt bei $t=7$, fällt danach und nähert sich von oben der Asymptote $y=5$. Begründe, dass er nach dem Hochpunkt einen Wendepunkt haben muss, und deute ihn im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Im Hochpunkt und unmittelbar danach ist der Graph rechtsgekrümmt, er fällt dort also immer steiler. Weil er sich der Asymptote $y=5$ nähert, muss er aber wieder flacher werden; dafür muss er linksgekrümmt werden. Am Wechsel von rechts- zu linksgekrümmt liegt ein Wendepunkt. Dort fällt der Graph am steilsten: Zu diesem Zeitpunkt geht der monatliche Absatz am stärksten zurück.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an. $u(t)$ ist der jährliche Umsatz eines Produkts nach $t$ Jahren.

<div data-ab-test="2,4,6,8,9" data-titel="Abschlusscheck"></div>
</section>
