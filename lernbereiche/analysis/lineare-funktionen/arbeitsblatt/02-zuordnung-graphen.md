---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Graphen und Gleichungen zuordnen"
check_id: analysis__lineare-funktionen__02
gebiet: analysis
lernbereich: lineare-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/lineare-funktionen/arbeitsblatt/02-zuordnung-graphen.html
---

<div class="ab-szenario" markdown="1">
Jede lineare Funktion hat die Form $f(x)=mx+b$, ihr Graph ist eine Gerade. Die **Steigung** $m$ gibt an, um wie viel sich der Funktionswert ändert, wenn $x$ um 1 wächst. Der **$y$-Achsenabschnitt** $b$ ist der Funktionswert an der Stelle $x=0$. Im Diagramm sind die Graphen von $f(x)=x+2$ und $g(x)=-2x+5$ dargestellt.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"x+2", "color":"#4363d8", "beschriftung_x":4.5, "beschriftung_seite":"links"},{"name":"g(x)", "term":"-2*x+5", "color":"#e6194b", "beschriftung_x":-1.2, "beschriftung_seite":"rechts"}]'
   xmin=-2 xmax=5 ymin=-4 ymax=8 xdtick=1 ydtick=1
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Der Graph von $f$ schneidet die $y$-Achse bei $2$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Punkt $(2 \mid 3)$ liegt auf dem Graphen von $g$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wächst $x$ um 1, wird $g(x)$ um 2 kleiner.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Graph von $g$ steigt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Graphen von $f$ und $g$ schneiden sich im Punkt $(1 \mid 3)$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $f(0)=0+2=2$.
2. Falsch: $g(2)=-2\cdot 2+5=1$, der Punkt $(2 \mid 1)$ liegt auf dem Graphen.
3. Richtig: Die Steigung von $g$ ist $m=-2$.
4. Falsch: Der Graph von $g$ fällt von links nach rechts.
5. Richtig: $f(1)=3$ und $g(1)=3$.
</div>
</section>

<div class="ab-info" markdown="1">
An der Gleichung $f(x)=mx+b$ lässt sich der Verlauf der Geraden ablesen, ohne einen Wert zu berechnen. Weil $b$ der Funktionswert an der Stelle $x=0$ ist, schneidet die Gerade die $y$-Achse im Punkt $(0 \mid b)$. Die Steigung zeigt sich im **Steigungsdreieck**: Gehst du von einem Punkt der Geraden 1 Einheit nach rechts, musst du $m$ Einheiten nach oben gehen, um wieder auf der Geraden zu landen, bei negativem $m$ nach unten. Beim Graphen von $g$ führt dieser Schritt von $(0 \mid 5)$ nach $(1 \mid 3)$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Eingezeichnet ist der Graph von $f(x)=2x+1$ mit einem Steigungsdreieck: vom Punkt $(0 \mid 1)$ eine Einheit nach rechts und $m=2$ Einheiten nach oben.

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"2*x+1", "beschriftung_x":2.4, "beschriftung_seite":"links"}]'
   steigungsdreiecke='[{"x":0,"y":1,"dx":1,"dy":2}]'
   xmin=-4 xmax=4 ymin=-6 ymax=6 xdtick=1 ydtick=1
%}
</div>

a) Zeichne die Graphen der folgenden Funktionen in das Koordinatensystem. Beginne jeweils im Punkt $(0 \mid b)$ und lege ein Steigungsdreieck an.

$$g(x)=2x-3 \qquad h(x)=4x+1 \qquad p(x)=-3x+1 \qquad q(x)=1$$

b) Bei $f$ und $g$ ist nur $b$ verschieden. Beschreibe, wie sich die Gerade ändert, wenn nur $b$ geändert wird.

<div class="ab-raum" style="--zeilen:2"></div>

c) Bei $f$, $h$, $p$ und $q$ ist nur $m$ verschieden. Was haben die vier Geraden gemeinsam? Woran erkennst du am Wert von $m$, ob die Gerade steigt, fällt oder waagerecht verläuft und wie steil sie ist?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $g$: durch $(0 \mid -3)$ und $(1 \mid -1)$; $h$: durch $(0 \mid 1)$ und $(1 \mid 5)$; $p$: durch $(0 \mid 1)$ und $(1 \mid -2)$; $q$: waagerecht auf der Höhe $1$.

b) Die Gerade wird nach oben oder unten verschoben, hier um 4 Einheiten nach unten. Ihre Richtung bleibt gleich: $f$ und $g$ verlaufen parallel.

c) Alle vier Geraden schneiden die $y$-Achse im Punkt $(0 \mid 1)$; eine Änderung von $m$ dreht die Gerade um diesen Punkt. Bei $m>0$ steigt die Gerade, so bei $f$ und $h$. Bei $m<0$ fällt sie, so bei $p$. Bei $m=0$ verläuft sie waagerecht, so bei $q$. Je größer der Betrag von $m$, desto steiler: $h$ mit $m=4$ ist steiler als $f$ mit $m=2$, und auch $p$ mit $m=-3$ ist steiler als $f$.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **$y$-Achsenabschnitt:** Den Punkt $(0 \mid b)$ auf der $y$-Achse suchen. Nur Geraden durch diesen Punkt kommen infrage.
2. **Vorzeichen von $m$:** $m>0$ steigend, $m<0$ fallend, $m=0$ waagerecht.
3. **Steilheit:** Bleiben mehrere Geraden übrig, den Betrag von $m$ vergleichen: Je größer er ist, desto steiler. Im Zweifel von $(0 \mid b)$ eine Einheit nach rechts gehen und prüfen, ob die Gerade dort um $m$ höher bzw. tiefer liegt.

Geraden mit gleicher Steigung verlaufen parallel; sie unterscheiden sich nur in $b$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Verbinde jede Beschreibung einer Geraden mit der passenden Funktionsgleichung.

<table class="ab-zuordnung">
<tr><td>(1) schneidet die $y$-Achse bei $1$ und fällt steil&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f_1(x)=x-4$</td></tr>
<tr><td>(2) schneidet die $y$-Achse bei $1$ und fällt flach&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f_2(x)=-4$</td></tr>
<tr><td>(3) verläuft durch den Ursprung und steigt&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f_3(x)=-0{,}25x+1$</td></tr>
<tr><td>(4) verläuft waagerecht&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f_4(x)=4x$</td></tr>
<tr><td>(5) schneidet die $y$-Achse bei $-4$ und steigt&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f_5(x)=-4x+1$</td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
- (1) $f_5(x)=-4x+1$: $b=1$, $m=-4$; der Betrag $4$ ist größer als $0{,}25$, also steiler.
- (2) $f_3(x)=-0{,}25x+1$: $b=1$, $m=-0{,}25$, flach fallend.
- (3) $f_4(x)=4x$: $b=0$, $m=4>0$.
- (4) $f_2(x)=-4$: $m=0$.
- (5) $f_1(x)=x-4$: $b=-4$, $m=1>0$. Bei $f_1$ ist die $-4$ der $y$-Achsenabschnitt, nicht die Steigung.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="12" data-raum="0,0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
a) Nur b verläuft durch $(0 \mid -5)$: **b**.

b) Durch $(0 \mid 6)$ verlaufen c und e, beide fallen. Der Betrag von $m=-0{,}75$ ist kleiner als der von $-3$, gesucht ist die flachere: **c**.

c) Nur a verläuft durch $(0 \mid -1)$, und a steigt: **a**.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="2,3,2" data-titel="Aufgabe 5" data-zusatz="Woran hätte man am Graphen a mit einem Steigungsdreieck erkennen können, dass er nicht die Steigung −3 hat?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Gib jeweils die Gleichung einer linearen Funktion an, deren Graph

1. fällt und die $y$-Achse unterhalb des Ursprungs schneidet,
2. durch den Ursprung verläuft und steiler ist als der Graph von $f(x)=-2x+5$,
3. die $x$-Achse nie schneidet.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Beispiele (viele Lösungen möglich):

1. $f(x)=-x-2$: $m<0$ und $b<0$.
2. $f(x)=3x$: $b=0$ und Betrag von $m$ größer als $2$, z. B. auch $f(x)=-2{,}5x$.
3. $f(x)=4$: $m=0$ und $b\neq 0$, eine waagerechte Gerade oberhalb oder unterhalb der $x$-Achse.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,4,7,9" data-titel="Abschlusscheck"></div>
</section>
