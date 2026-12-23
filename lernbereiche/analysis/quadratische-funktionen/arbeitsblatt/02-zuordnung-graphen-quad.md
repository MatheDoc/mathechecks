---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Parabeln und Gleichungen zuordnen"
check_id: analysis__quadratische-funktionen__02
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/02-zuordnung-graphen-quad.html
---

<div class="ab-szenario" markdown="1">
Der Graph einer quadratischen Funktion heißt **Parabel**. Die einfachste ist die **Normalparabel**, der Graph von $f(x)=x^2$. Jede Parabel hat einen tiefsten oder höchsten Punkt, den **Scheitelpunkt** $S$, und ist symmetrisch zur senkrechten Geraden durch $S$. Im Diagramm sind die Normalparabel und der Graph von $g(x)=x^2-6x+5$ dargestellt.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"x^2", "color":"#4363d8", "beschriftung_x":-2.3, "beschriftung_seite":"rechts"},{"name":"g(x)", "term":"x^2-6*x+5", "color":"#e6194b", "beschriftung_x":5.8, "beschriftung_seite":"links"}]'
   xmin=-3 xmax=7 ymin=-5 ymax=6
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Die Funktion $g$ hat die Nullstellen $1$ und $5$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Graph von $g$ schneidet die $y$-Achse bei $-4$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Punkt $(4 \mid -3)$ liegt auf dem Graphen von $g$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Graph von $g$ ist symmetrisch zur $y$-Achse.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Der Graph von $g$ schneidet die $x$-Achse bei $1$ und bei $5$.
2. Falsch: Er schneidet die $y$-Achse bei $g(0)=5$. Der Wert $-4$ ist die $y$-Koordinate des Scheitelpunkts.
3. Richtig: $g(4)=4^2-6\cdot 4+5=-3$.
4. Falsch: Er ist symmetrisch zur senkrechten Geraden durch seinen Scheitelpunkt $S(3 \mid -4)$. Symmetrisch zur $y$-Achse ist die Normalparabel.
</div>
</section>

<div class="ab-info" markdown="1">
Der Term von $g$ lässt sich auf drei Arten schreiben. Vorn steht immer derselbe **Öffnungsfaktor** $a$, bei $g$ ist $a=1$. Darüber hinaus zeigt jede Form eine andere Eigenschaft der Parabel:

| Form | allgemein | direkt ablesbar | Beispiel $g$ |
|---|---|---|---|
| **Normalform** | $ax^2+bx+c$ | Schnitt mit der $y$-Achse bei $c$ | $x^2-6x+5$ |
| **Scheitelpunktform** | $a(x-d)^2+e$ | Scheitelpunkt $S(d \mid e)$ | $(x-3)^2-4$ |
| **faktorisierte Form** | $a(x-x_1)(x-x_2)$ | Nullstellen $x_1$ und $x_2$, falls vorhanden | $(x-1)(x-5)$ |

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

a) Berechne die fehlenden Funktionswerte. Zeichne dann die Graphen von $h$, $p$ und $q$ zur Normalparabel $f(x)=x^2$ in das Koordinatensystem und beschrifte sie. Nutze die Symmetrie zur $y$-Achse.

<table>
<thead><tr><th style="width:50mm">$x$</th><th style="width:28mm; text-align:center">$0$</th><th style="width:28mm; text-align:center">$1$</th><th style="width:28mm; text-align:center">$2$</th></tr></thead>
<tbody>
<tr style="height:8mm"><td>$h(x)=2x^2$</td><td></td><td></td><td></td></tr>
<tr style="height:8mm"><td>$p(x)=-0{,}5x^2$</td><td></td><td></td><td></td></tr>
<tr style="height:8mm"><td>$q(x)=x^2-4$</td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"x^2", "beschriftung_x":2.6, "beschriftung_seite":"links"}]'
   xmin=-4 xmax=4 ymin=-5 ymax=8 xdtick=1 ydtick=1
%}
</div>

b) Bei $f$, $h$ und $p$ ist nur der Öffnungsfaktor $a$ verschieden. Wie bestimmt der Wert von $a$, in welche Richtung die Parabel geöffnet ist und wie breit sie ist?

<div class="ab-raum" style="--zeilen:4"></div>

c) Bei $f$ und $q$ ist nur der Summand $c$ verschieden. Wie wirkt sich das auf die Parabel aus?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Funktionswerte an den Stellen $0$, $1$ und $2$:

- $h$: $0$; $2$; $8$
- $p$: $0$; $-0{,}5$; $-2$
- $q$: $-4$; $-3$; $0$

An den Stellen $-1$ und $-2$ sind die Funktionswerte dieselben wie bei $1$ und $2$.

b) Das Vorzeichen von $a$ bestimmt die Öffnung: Bei $a>0$ ist die Parabel nach oben geöffnet ($f$ und $h$), bei $a<0$ nach unten ($p$). Der Betrag von $a$ bestimmt die Breite: Ist er größer als $1$, ist die Parabel schmaler als die Normalparabel ($h$ mit $a=2$). Ist er kleiner als $1$, ist sie breiter ($p$ mit $a=-0{,}5$).

c) Die Parabel wird nach oben oder unten verschoben, hier um 4 Einheiten nach unten. Öffnung und Breite bleiben gleich.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Öffnung:** $a>0$ nach oben, $a<0$ nach unten. Damit scheiden oft schon mehrere Graphen aus.
2. **Merkmal der Form:** An der Gleichung erkennen, welche Form vorliegt, das zugehörige Merkmal ablesen und am Graphen suchen.
3. **Breite:** Bleiben mehrere Graphen übrig, den Betrag von $a$ vergleichen: Je größer er ist, desto schmaler ist die Parabel.

**Vorzeichen in der Klammer:** In der Scheitelpunktform und in der faktorisierten Form steht in der Klammer ein Minus. $x-2$ gehört deshalb zum Wert $2$, $x+2=x-(-2)$ zum Wert $-2$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Lies aus jeder Gleichung ab, wie die Parabel geöffnet ist und welches Merkmal die Form zeigt. Die erste Zeile ist vorgegeben.

<table>
<thead><tr><th style="width:52mm">Gleichung</th><th style="width:36mm">Öffnung</th><th style="width:84mm">Merkmal</th></tr></thead>
<tbody>
<tr style="height:11mm"><td>$f_1(x)=-(x+3)^2+5$</td><td>nach unten</td><td>Scheitelpunkt $S(-3 \mid 5)$</td></tr>
<tr style="height:11mm"><td>$f_2(x)=2(x+4)(x-1)$</td><td></td><td></td></tr>
<tr style="height:11mm"><td>$f_3(x)=-0{,}5x^2+3x-2$</td><td></td><td></td></tr>
<tr style="height:11mm"><td>$f_4(x)=-x(x-7)$</td><td></td><td></td></tr>
<tr style="height:11mm"><td>$f_5(x)=3(x+5)^2$</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
- $f_2$: nach oben, Nullstellen $-4$ und $1$
- $f_3$: nach unten, Schnitt mit der $y$-Achse bei $-2$
- $f_4$: nach unten, Nullstellen $0$ und $7$; der Faktor $x$ steht für $x-0$
- $f_5$: nach oben, Scheitelpunkt $S(-5 \mid 0)$, denn $e=0$. Die Parabel berührt dort die $x$-Achse, $-5$ ist also auch die einzige Nullstelle.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Ordne den Graphen a, b, c und d die passenden Gleichungen zu. Ergänze dazu die Lücken.

$$\begin{aligned}
f_1(x)&=2(x+1)^2-4 &\qquad f_2(x)&=-0{,}5x^2-2x+3 \\
f_3(x)&=0{,}5(x+1)^2-4 &\qquad f_4(x)&=-(x-2)(x-5)
\end{aligned}$$

{% include graph.html
   funktionen='[{"name":"a", "term":"-0.5*x^2-2*x+3", "beschriftung_x":-4, "beschriftung_seite":"links"},{"name":"b", "term":"0.5*(x+1)^2-4", "beschriftung_x":2.9, "beschriftung_seite":"links"},{"name":"c", "term":"-(x-2)*(x-5)", "beschriftung_x":4.6, "beschriftung_seite":"rechts"},{"name":"d", "term":"2*(x+1)^2-4", "beschriftung_x":1.1, "beschriftung_seite":"links"}]'
   xmin=-5 xmax=6 ymin=-5 ymax=6
%}

- Nach unten geöffnet: Gleichungen von $\luecke[15mm]$ und $\luecke[15mm]$, Graphen $\luecke[15mm]$ und $\luecke[15mm]$
- Der Graph von $f_2$ schneidet die $y$-Achse bei $\luecke[15mm]$. Also gehört $f_2$ zu Graph $\luecke[15mm]$.
- $f_4$ hat die Nullstellen $\luecke[15mm]$ und $\luecke[15mm]$ und gehört zu Graph $\luecke[15mm]$.
- Die Graphen von $f_1$ und $f_3$ haben beide den Scheitelpunkt $S(\luecke[15mm] \mid \luecke[15mm])$. Schmaler ist die Parabel zu $\luecke[15mm]$. Also gehört $f_1$ zu Graph $\luecke[15mm]$ und $f_3$ zu Graph $\luecke[15mm]$.

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
- Nach unten geöffnet: Gleichungen von $f_2$ und $f_4$ (negativer Öffnungsfaktor), Graphen a und c.
- Der Graph von $f_2$ schneidet die $y$-Achse bei $3$, $f_2$ gehört zu **Graph a**.
- $f_4$ hat die Nullstellen $2$ und $5$ und gehört zu **Graph c**.
- Die Graphen von $f_1$ und $f_3$ haben beide den Scheitelpunkt $S(-1 \mid -4)$. Der Betrag von $a$ ist bei $f_1$ größer ($2$ statt $0{,}5$), also ist die Parabel zu $f_1$ schmaler. $f_1$ gehört zu **Graph d**, $f_3$ zu **Graph b**.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="4" data-raum="0,0,0,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
Nach unten geöffnet sind a und d, nach oben b und c.

a) Graph a: $f(x)=-0{,}25x^2-1{,}5x-2$. Der Graph schneidet die $y$-Achse bei $-2$ und ist breiter als die Normalparabel.

b) Graph b: $f(x)=0{,}5(x+3)(x-1)$. Von den nach oben geöffneten Parabeln hat nur b die Nullstellen $-3$ und $1$.

c) Graph c: $f(x)=0{,}5(x-1)^2-2$. Der Scheitelpunkt ist $S(1 \mid -2)$.

d) Graph d: $f(x)=-x^2+x+6$. Der Graph schneidet die $y$-Achse bei $6$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 6" data-zusatz="Wie lässt sich mit einem einzigen Funktionswert zeigen, dass Graph a nicht zu $f$ gehört?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Gegeben ist die Funktion $f(x)=2(x-4)^2-1$.

a) Der Graph von $f$ wird an der $y$-Achse gespiegelt. Gib die Gleichung der gespiegelten Parabel an.

<div class="ab-raum" style="--zeilen:2"></div>

b) Der Graph von $f$ wird an der $x$-Achse gespiegelt. Gib die Gleichung der gespiegelten Parabel an.

<div class="ab-raum" style="--zeilen:2"></div>

c) Bei welchen quadratischen Funktionen ändert eine Spiegelung an der $y$-Achse den Graphen nicht? Beschreibe, woran du das an der Scheitelpunktform und an der Normalform erkennst.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Der Scheitelpunkt $S(4 \mid -1)$ wandert zu $(-4 \mid -1)$, Öffnung und Breite bleiben gleich: $g(x)=2(x+4)^2-1$.

b) Der Scheitelpunkt wandert zu $(4 \mid 1)$, und die Parabel ist nach unten geöffnet: $k(x)=-2(x-4)^2+1$.

c) Der Scheitelpunkt muss auf der $y$-Achse liegen. In der Scheitelpunktform ist dann $d=0$, die Gleichung lautet $f(x)=ax^2+e$. Das ist zugleich die Normalform mit $b=0$: Es gibt keinen Summanden mit $x$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,3,5,7,8" data-titel="Abschlusscheck"></div>
</section>
