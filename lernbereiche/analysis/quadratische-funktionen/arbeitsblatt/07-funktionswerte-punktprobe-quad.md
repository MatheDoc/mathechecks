---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Funktionswerte, Stellen und Punktprobe bei Parabeln"
check_id: analysis__quadratische-funktionen__07
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/07-funktionswerte-punktprobe-quad.html
---

<div class="ab-szenario" markdown="1">
Der Graph einer quadratischen Funktion ist eine **Parabel**, ihr höchster oder tiefster Punkt ist der **Scheitelpunkt**. Zu jeder **Stelle** $x$ gehört genau ein **Funktionswert** $f(x)$: die Höhe, auf der die Parabel an dieser Stelle verläuft. Umgekehrt kann man eine Höhe vorgeben und fragen, an welchen Stellen die Parabel sie erreicht. Das Diagramm zeigt eine Parabel und drei Punkte $A$, $B$ und $C$.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"-0.5*x^2+2*x+2", "beschriftung_x":5.4, "beschriftung_seite":"rechts"}]'
   punkte='[{"x":-1,"y":2,"text":"A(−1 | 2)","label":"A","label_seite":"oben"},{"x":3,"y":1,"text":"B(3 | 1)","label":"B","label_seite":"rechts"},{"x":5,"y":-0.5,"text":"C(5 | −0,5)","label":"C","label_seite":"links_unten"}]'
   xmin=-4 xmax=8 ymin=-6 ymax=6 xdtick=1 ydtick=1
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies alle Stellen ab, an denen $f$ den angegebenen Funktionswert hat. Setze einen Strich, wenn es keine gibt.

| Funktionswert | $2$ | $4$ | $5$ | $-4$ |
|---|---|---|---|---|
| Stellen | | | | |
{: .ab-ausfuelltabelle}

b) Trage ein, wie $A$, $B$ und $C$ zum Graphen liegen.

auf dem Graphen: $\luecke[15mm]\quad$ oberhalb: $\luecke[15mm]\quad$ unterhalb: $\luecke[15mm]$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Funktionswert | $2$ | $4$ | $5$ | $-4$ |
|---|---|---|---|---|
| Stellen | $0$ und $4$ | $2$ | – | $-2$ und $6$ |

b) $C$ liegt auf dem Graphen, $A$ oberhalb und $B$ unterhalb. Verglichen wird mit der Höhe der Parabel an derselben Stelle: An der Stelle $-1$ verläuft sie auf der Höhe $-0{,}5$, an der Stelle $3$ auf der Höhe $3{,}5$.
</div>
</section>

<div class="ab-info" markdown="1">
Mit der Funktionsgleichung beantwortest du solche Fragen genau und ohne Zeichnung. Entscheidend ist, was gegeben ist. Bei gegebener Stelle wird eingesetzt. Bei gegebenem Funktionswert entsteht dagegen eine quadratische Gleichung, und sie kann mehr als eine Lösung haben. Am Graphen lässt sich das gut erkennen: Eine waagerechte Gerade auf der Höhe $y_0$ schneidet die Parabel zweimal, berührt sie im Scheitelpunkt oder verfehlt sie ganz.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Funktionswert** $f(x_0)$: $x_0$ für $x$ einsetzen, negative Zahlen in Klammern.
- **Alle Stellen mit $f(x)=y_0$:**
  1. $y_0$ auf die linke Seite bringen, sodass rechts $0$ steht, und normieren: $x^2+px+q=0$.
  2. pq-Formel anwenden: $x_{1,2}=-\frac{p}{2}\pm\sqrt{\left(\frac{p}{2}\right)^2-q}$. Steht unter der Wurzel eine negative Zahl, gibt es keine Stelle.
  3. Alle Lösungen angeben, wenn nötig auf zwei Nachkommastellen gerundet.
- **Kürzerer Weg** in der Scheitelpunktform oder ohne $x$-Glied: $f(x)=y_0$ direkt nach dem Quadrat auflösen, dann die Wurzel mit beiden Vorzeichen berücksichtigen.
- **Punktprobe** für $P(x_0 \mid y_0)$: $f(x_0)$ berechnen und mit $y_0$ vergleichen. Bei $y_0=f(x_0)$ liegt $P$ auf dem Graphen, bei $y_0>f(x_0)$ oberhalb, bei $y_0<f(x_0)$ unterhalb.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gegeben ist $k(x)=-0{,}5x^2-3x+2$. Vervollständige die Rechnungen.

a) Funktionswert an der Stelle $-5$:

$$k(-5)=-0{,}5\cdot(\luecke[15mm])^2-3\cdot(\luecke[15mm])+2=\luecke[20mm]+\luecke[15mm]+2=\luecke[15mm]$$

b) Alle Stellen mit $k(x)=6$:

$$\begin{aligned}
-0{,}5x^2-3x+2 &= 6 \\
-0{,}5x^2-3x\;\luecke[15mm] &= 0 \\
x^2+\luecke[15mm]x+\luecke[15mm] &= 0
\end{aligned}$$

$$p=\luecke[15mm],\quad q=\luecke[15mm] \qquad x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[15mm]-\luecke[15mm]}=\luecke[15mm]\pm\luecke[15mm]$$

$$x_1=\luecke[15mm] \qquad x_2=\luecke[15mm]$$

c) Lage des Punktes $P(2 \mid -7)$ zum Graphen von $k$:

$$k(2)=\luecke[70mm]=\luecke[15mm]$$

Vergleich: $-7$ $\luecke[15mm]$ $k(2)$, also liegt $P$ <span class="ab-luecke"></span> des Graphen.

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $k(-5)=-0{,}5\cdot(-5)^2-3\cdot(-5)+2=-12{,}5+15+2=4{,}5$

b) Die $6$ auf die linke Seite bringen, dann durch $-0{,}5$ teilen:

$$\begin{aligned}
-0{,}5x^2-3x-4 &= 0 \\
x^2+6x+8 &= 0
\end{aligned}$$

Mit $p=6$ und $q=8$ ist $x_{1,2}=-3\pm\sqrt{9-8}=-3\pm 1$, also $x_1=-4$ und $x_2=-2$.

c) $k(2)=-0{,}5\cdot 2^2-3\cdot 2+2=-2-6+2=-6$. Wegen $-7<-6$ liegt $P$ unterhalb des Graphen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die Punkte $R$, $S$ und $T$ sollen auf dem Graphen von $h(x)=-2x^2+8$ liegen. Von jedem Punkt ist nur eine Koordinate bekannt. Berechne die fehlende Koordinate. Gib alle Möglichkeiten an.

<table>
<thead><tr><th style="width:26mm">Punkt</th><th style="width:100mm">Rechnung</th><th style="width:46mm">fehlende Koordinate</th></tr></thead>
<tbody>
<tr style="height:20mm"><td>$R(-3 \mid \ldots)$</td><td></td><td></td></tr>
<tr style="height:30mm"><td>$S(\ldots \mid -24)$</td><td></td><td></td></tr>
<tr style="height:24mm"><td>$T(\ldots \mid 8)$</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Bei $R$ ist die Stelle gegeben, bei $S$ und $T$ der Funktionswert.

- $R$: $h(-3)=-2\cdot(-3)^2+8=-18+8=-10$
- $S$: ${-2x^2}+8=-24$, also ${-2x^2}=-32$ und $x^2=16$. Es gibt zwei Möglichkeiten: $x_1=-4$ und $x_2=4$.
- $T$: ${-2x^2}+8=8$, also ${-2x^2}=0$ und $x^2=0$. Die einzige Möglichkeit ist $x=0$. $T$ ist der Scheitelpunkt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="19" data-raum="2,6,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="19" markdown="1">
a) $f(3{,}5)=-3{,}5^2+4\cdot 3{,}5+4=-12{,}25+14+4=5{,}75$

b) Die $-2$ auf die linke Seite bringen, dann durch $-1$ teilen:

$$\begin{aligned}
-x^2+4x+4 &= -2 \\
-x^2+4x+6 &= 0 \\
x^2-4x-6 &= 0
\end{aligned}$$

Mit $p=-4$ und $q=-6$ ist $x_{1,2}=2\pm\sqrt{4+6}=2\pm\sqrt{10}$, also $x_1\approx -1{,}16$ und $x_2\approx 5{,}16$.

c) $f(-1)=-(-1)^2+4\cdot(-1)+4=-1-4+4=-1$. Wegen $1>-1$ liegt $P$ oberhalb des Graphen.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Gegeben ist $g(x)=0{,}25x^2-x+3$.

a) Bestimme mit der pq-Formel alle Stellen mit $g(x)=6$, mit $g(x)=2$ und mit $g(x)=1$.

<table>
<thead><tr><th style="width:24mm">Gleichung</th><th style="width:52mm">normierte Form</th><th style="width:62mm">pq-Formel</th><th style="width:34mm">Stellen</th></tr></thead>
<tbody>
<tr style="height:16mm"><td>$g(x)=6$</td><td></td><td></td><td></td></tr>
<tr style="height:16mm"><td>$g(x)=2$</td><td></td><td></td><td></td></tr>
<tr style="height:16mm"><td>$g(x)=1$</td><td></td><td></td><td></td></tr>
</tbody>
</table>

b) Zeichne die waagerechten Geraden auf den Höhen $6$, $2$ und $1$ ein. Markiere die Punkte der Parabel, die du aus a) kennst, und den Schnittpunkt mit der $y$-Achse. Skizziere damit den Graphen von $g$ und vergleiche mit der Anzahl der Stellen aus a).

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[]'
   xmin=-4 xmax=8 ymin=-1 ymax=8 xdtick=1 ydtick=1
%}
</div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) Jeweils die rechte Seite nach links bringen und durch $0{,}25$ teilen:

| Gleichung | normierte Form | pq-Formel | Stellen |
|---|---|---|---|
| $g(x)=6$ | $x^2-4x-12=0$ | $2\pm\sqrt{4+12}=2\pm 4$ | $-2$ und $6$ |
| $g(x)=2$ | $x^2-4x+4=0$ | $2\pm\sqrt{4-4}=2$ | $2$ |
| $g(x)=1$ | $x^2-4x+8=0$ | $2\pm\sqrt{4-8}$ | keine |

b) Bekannt sind $(-2 \mid 6)$, $(6 \mid 6)$, der Scheitelpunkt $(2 \mid 2)$ und $(0 \mid 3)$. Die Gerade auf der Höhe $6$ schneidet die Parabel zweimal, die auf der Höhe $2$ berührt sie, die auf der Höhe $1$ verfehlt sie.

{% include graph.html
   funktionen='[{"name":"g(x)", "term":"0.25*x^2-x+3", "beschriftung_x":6.8, "beschriftung_seite":"links"},{"name":"y = 6", "term":"6+0*x", "dash":"dash", "beschriftung_x":1.5, "beschriftung_seite":"oben"},{"name":"y = 2", "term":"2+0*x", "dash":"dash", "beschriftung_x":7, "beschriftung_seite":"oben"},{"name":"y = 1", "term":"1+0*x", "dash":"dash", "beschriftung_x":7, "beschriftung_seite":"unten"}]'
   punkte='[{"x":-2,"y":6,"text":"(−2 | 6)"},{"x":6,"y":6,"text":"(6 | 6)"},{"x":2,"y":2,"text":"(2 | 2)"},{"x":0,"y":3,"text":"(0 | 3)"}]'
   xmin=-4 xmax=8 ymin=-1 ymax=8 xdtick=1 ydtick=1
%}

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="3" data-raum="2,5,2" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
a) $f(-2{,}5)=2\cdot(-2{,}5-2)^2-8=2\cdot 20{,}25-8=32{,}5$

b) Direkt nach dem Quadrat auflösen:

$$\begin{aligned}
2(x-2)^2-8 &= 2 \\
2(x-2)^2 &= 10 \\
(x-2)^2 &= 5 \\
x-2 &\approx -2{,}24 \quad\text{oder}\quad x-2\approx 2{,}24
\end{aligned}$$

$x_1\approx -0{,}24$ und $x_2\approx 4{,}24$

c) $f(-4)=2\cdot(-4-2)^2-8=2\cdot 36-8=64$. Der Punkt $P$ liegt auf dem Graphen.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,5,3" data-titel="Aufgabe 7" data-zusatz="Setze das falsche Ergebnis $x_2=5$ in $f(x)$ ein. Welche besonderen Stellen von $f$ wurden in der fehlerhaften Lösung tatsächlich berechnet?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Von einer quadratischen Funktion $u$ ist nur bekannt: $u(-3)=7$ und $u(5)=7$, und der kleinste Funktionswert ist $-1$. Löse die Aufgabe, ohne die Funktionsgleichung zu bestimmen.

a) Gib den Scheitelpunkt der Parabel an und begründe.

<div class="ab-raum" style="--zeilen:3"></div>

b) Wie liegen die Punkte $P(6 \mid 7)$ und $Q(0 \mid 7)$ zum Graphen von $u$? Begründe.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Stellen mit gleichem Funktionswert liegen symmetrisch zur Stelle des Scheitelpunkts. Die Mitte zwischen $-3$ und $5$ ist $1$. Der kleinste Funktionswert wird im Scheitelpunkt angenommen, also ist $S(1 \mid -1)$.

b) Die Parabel ist nach oben geöffnet, weil es einen kleinsten Funktionswert gibt. Rechts vom Scheitelpunkt steigt die Parabel. Bei $x=5$ hat sie die Höhe $7$ erreicht, also ist $u(6)>7$ und $P$ liegt unterhalb des Graphen. Zwischen den Stellen $-3$ und $5$ verläuft sie unter der Höhe $7$, also ist $u(0)<7$ und $Q$ liegt oberhalb.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,4,1,5,8" data-titel="Abschlusscheck"></div>
</section>
