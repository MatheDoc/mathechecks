---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Gleichung einer linearen Funktion aus dem Graphen"
check_id: analysis__lineare-funktionen__03
gebiet: analysis
lernbereich: lineare-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/lineare-funktionen/arbeitsblatt/03-graph-zu-gleichung.html
---

<div class="ab-szenario" markdown="1">
Jede lineare Funktion hat die Form $f(x)=mx+b$ mit der **Steigung** $m$ (Änderung des Funktionswerts, wenn $x$ um 1 wächst) und dem **$y$-Achsenabschnitt** $b$ (Funktionswert an der Stelle $x=0$). Oft ist nur die Gerade gegeben, wie im Diagramm, und die Gleichung gesucht.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"1.5*x-2", "beschriftung_x":4.6, "beschriftung_seite":"links"}]'
   xmin=-3 xmax=5 ymin=-5 ymax=6 xdtick=1 ydtick=1
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Der Graph schneidet die $y$-Achse bei $-2$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Graph fällt von links nach rechts.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Punkt $(2 \mid 1)$ liegt auf dem Graphen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Geht man vom Punkt $(0 \mid -2)$ eine Einheit nach rechts, trifft der Graph dort wieder einen Gitterpunkt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Graph schneidet die $x$-Achse bei $-2$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Der Graph schneidet die $y$-Achse im Punkt $(0 \mid -2)$.
2. Falsch: Der Graph steigt von links nach rechts.
3. Richtig: Der Graph verläuft durch den Gitterpunkt $(2 \mid 1)$.
4. Falsch: Bei $x=1$ liegt der Graph bei $-0{,}5$, zwischen zwei Gitterlinien.
5. Falsch: Bei $-2$ schneidet der Graph die $y$-Achse; die $x$-Achse schneidet er zwischen $1$ und $2$.
</div>
</section>

<div class="ab-info" markdown="1">
Ist nur die Gerade gegeben, steckt die Gleichung $f(x)=mx+b$ in zwei Merkmalen des Graphen: Der $y$-Achsenabschnitt $b$ ist die $y$-Koordinate des Schnittpunkts mit der $y$-Achse. Die Steigung liest du an einem **Steigungsdreieck** ab, das nicht 1 Einheit breit sein muss: Zwischen zwei Punkten der Geraden gehst du $\Delta x$ Einheiten nach rechts und $\Delta y$ Einheiten nach oben oder unten. Die Steigung ist das Verhältnis

$$m=\frac{\Delta y}{\Delta x}$$

Trifft die Gerade nach 1 Einheit keinen Gitterpunkt, wählt man ein breiteres Dreieck zwischen zwei Gitterpunkten. Jedes Steigungsdreieck an derselben Geraden ergibt dieselbe Steigung.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **$y$-Achsenabschnitt $b$:** Schnittpunkt mit der $y$-Achse ablesen, nicht mit der $x$-Achse.
2. **Steigung $m$:** zwei Gitterpunkte der Geraden wählen, $\Delta x$ nach rechts und $\Delta y$ nach oben bzw. unten abzählen, $m=\frac{\Delta y}{\Delta x}$. Fällt die Gerade, ist $\Delta y$ und damit $m$ negativ.
3. **Funktionsgleichung** $f(x)=mx+b$ angeben. Zur Kontrolle einen weiteren abgelesenen Punkt einsetzen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Im Koordinatensystem sind die Graphen der linearen Funktionen $g$, $h$ und $p$ dargestellt.

{% include graph.html
   funktionen='[{"name":"g(x)", "term":"-2*x+3", "color":"#e6194b", "beschriftung_x":-1, "beschriftung_seite":"rechts"},{"name":"h(x)", "term":"0.75*x-2", "color":"#3cb44b", "beschriftung_x":4.5, "beschriftung_seite":"links"},{"name":"p(x)", "term":"-0.4*x+1", "color":"#4363d8", "beschriftung_x":-4.5, "beschriftung_seite":"oben"}]'
   xmin=-6 xmax=6 ymin=-5 ymax=6 xdtick=1 ydtick=1
%}

Bestimme jeweils $b$, ein Steigungsdreieck zwischen zwei Gitterpunkten und die Funktionsgleichung. Die erste Zeile ist teilweise ausgefüllt. Zeichne die Steigungsdreiecke ins Diagramm ein.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:12%">Graph</th><th style="width:12%">$b$</th><th style="width:12%">$\Delta x$</th><th style="width:12%">$\Delta y$</th><th style="width:14%">$m$</th><th style="width:38%">Gleichung</th></tr></thead>
<tbody>
<tr><td>$g$</td><td>$3$</td><td>$1$</td><td>$-2$</td><td></td><td></td></tr>
<tr><td>$h$</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>$p$</td><td></td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Graph | $b$ | $\Delta x$ | $\Delta y$ | $m$ | Gleichung |
|---|---|---|---|---|---|
| $g$ | $3$ | $1$ | $-2$ | $-2$ | $g(x)=-2x+3$ |
| $h$ | $-2$ | $4$ | $3$ | $0{,}75$ | $h(x)=0{,}75x-2$ |
| $p$ | $1$ | $5$ | $-2$ | $-0{,}4$ | $p(x)=-0{,}4x+1$ |

Andere Steigungsdreiecke sind möglich, z. B. für $g$ mit $\Delta x=2$ und $\Delta y=-4$; der Quotient bleibt gleich.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="12" data-raum="4" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
$b=1$. Von $(0 \mid 1)$ nach $(2 \mid -2)$: $\Delta x=2$, $\Delta y=-3$.

$m=\frac{-3}{2}=-1{,}5$

$f(x)=-1{,}5x+1$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-fehler data-raum="2,2,2" data-titel="Aufgabe 4" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass $m=2{,}5$ nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 5</h3>

An der Geraden einer steigenden linearen Funktion liegt ein Steigungsdreieck, dessen Ecken auf der Geraden Gitterpunkte sind. Es ist 8 Einheiten breit und 6 Einheiten hoch.

a) Bestimme die Steigung $m$.

<div class="ab-raum" style="--zeilen:1"></div>

b) Gib das kleinste Steigungsdreieck an dieser Geraden an, dessen Ecken auf der Geraden ebenfalls Gitterpunkte sind. Begründe, warum es kein kleineres gibt.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) $m=\frac{6}{8}=0{,}75$

b) 4 Einheiten nach rechts und 3 nach oben, denn $\frac{3}{4}=0{,}75$. Bei 1, 2 oder 3 Einheiten nach rechts ginge es um $0{,}75$, $1{,}5$ bzw. $2{,}25$ Einheiten nach oben. Das sind keine ganzen Zahlen, die Ecke läge also nicht auf einem Gitterpunkt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,5,6,9" data-titel="Abschlusscheck"></div>
</section>
