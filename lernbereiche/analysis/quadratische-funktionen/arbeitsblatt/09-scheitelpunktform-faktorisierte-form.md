---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Scheitelpunkt bestimmen und Formen umwandeln"
check_id: analysis__quadratische-funktionen__09
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/09-scheitelpunktform-faktorisierte-form.html
---

<div class="ab-szenario" markdown="1">
Der Graph einer quadratischen Funktion ist eine **Parabel**, ihr höchster oder tiefster Punkt ist der **Scheitelpunkt** $S$. Dieselbe Funktion lässt sich mit verschiedenen Termen beschreiben. Vorn steht dabei immer derselbe **Öffnungsfaktor** $a$, bei der dargestellten Funktion $f$ ist $a=0{,}5$:

| Normalform | Scheitelpunktform | faktorisierte Form |
|---|---|---|
| $f(x)=0{,}5x^2-3x+2{,}5$ | $f(x)=0{,}5(x-3)^2-2$ | $f(x)=0{,}5(x-1)(x-5)$ |

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*x^2-3*x+2.5", "beschriftung_x":6.4, "beschriftung_seite":"links"}]'
   xmin=-2 xmax=8 ymin=-4 ymax=6
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Gib die Merkmale der Parabel an. Notiere auch, in welcher Form der Funktionsgleichung du sie ohne Rechnung erkennst.

<table>
<thead><tr><th style="width:58mm">Merkmal</th><th style="width:50mm">Wert bzw. Punkt</th><th style="width:60mm">erkennbar in der</th></tr></thead>
<tbody>
<tr style="height:9mm"><td>Nullstellen</td><td></td><td></td></tr>
<tr style="height:9mm"><td>Scheitelpunkt</td><td></td><td></td></tr>
<tr style="height:9mm"><td>Schnitt mit der $y$-Achse</td><td></td><td></td></tr>
</tbody>
</table>

b) Ergänze die Zahlen so, dass eine binomische Formel entsteht.

$$x^2+12x+\luecke[15mm]=(x+\luecke[15mm])^2 \qquad\quad x^2-3x+\luecke[15mm]=(x-\luecke[15mm])^2$$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Merkmal | Wert bzw. Punkt | erkennbar in der |
|---|---|---|
| Nullstellen | $1$ und $5$ | faktorisierten Form |
| Scheitelpunkt | $S(3 \mid -2)$ | Scheitelpunktform |
| Schnitt mit der $y$-Achse | bei $2{,}5$ | Normalform |

b) $x^2+12x+36=(x+6)^2$ und $x^2-3x+2{,}25=(x-1{,}5)^2$. In der Klammer steht die Hälfte der Zahl vor $x$, ergänzt wird ihr Quadrat.
</div>
</section>

<div class="ab-info" markdown="1">
Zur Normalform führt das Ausmultiplizieren. Der umgekehrte Weg zur Scheitelpunktform heißt **quadratische Ergänzung**. Das Bild zeigt die Idee für $x^2+6x$:

<div style="display:flex; align-items:center; gap:10mm; margin:3mm 0">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 47 47" style="width:47mm; height:47mm; flex:none" font-family="Times New Roman, serif" font-size="5" text-anchor="middle" role="img" aria-label="Quadrat mit Seitenlänge x, zwei Streifen der Breite 3 und eine fehlende Ecke"><g stroke="#333" stroke-width="0.35"><rect x="7" y="7" width="27" height="27" fill="#d9d9d9"/><rect x="34" y="7" width="12" height="27" fill="#f0f0f0"/><rect x="7" y="34" width="27" height="12" fill="#f0f0f0"/><rect x="34" y="34" width="12" height="12" fill="none" stroke-dasharray="1.2 1"/></g><g font-style="italic"><text x="20.5" y="5">x</text><text x="3.5" y="22">x</text></g><text x="40" y="5">3</text><text x="3.5" y="41.7">3</text><text x="20.5" y="22"><tspan font-style="italic">x</tspan>²</text><text x="40" y="22">3<tspan font-style="italic">x</tspan></text><text x="20.5" y="41.7">3<tspan font-style="italic">x</tspan></text><text x="40" y="41.7">9</text></svg>
<div markdown="1">
Ein Quadrat und zwei gleich breite Streifen bilden fast ein großes Quadrat mit der Seitenlänge $x+3$. Es fehlt nur die gestrichelte Ecke mit dem Flächeninhalt $3^2=9$. Damit der Term seinen Wert behält, wird die ergänzte $9$ sofort wieder abgezogen:

$$x^2+6x=x^2+6x+9-9=(x+3)^2-9$$

</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **In die Normalform** $ax^2+bx+c$: Erst die Klammern ausmultiplizieren, dann mit $a$ multiplizieren und zusammenfassen. Dabei gilt $(x-d)^2=x^2-2dx+d^2$.
- **In die Scheitelpunktform** $a(x-d)^2+e$:
  1. $a$ aus den Gliedern mit $x$ ausklammern.
  2. In der Klammer quadratisch ergänzen.
  3. Quadrat bilden, zusammenfassen und den Scheitelpunkt $S(d \mid e)$ ablesen.
- **Abkürzung:** $d=-\frac{b}{2a}$ und $e=f(d)$ berechnen und mit $a$ in die Scheitelpunktform einsetzen.
- **In die faktorisierte Form** $a(x-x_1)(x-x_2)$: $f(x)=0$ setzen, durch $a$ teilen (normierte Form $x^2+px+q=0$) und die Nullstellen mit $x_{1,2}=-\frac{p}{2}\pm\sqrt{\left(\frac{p}{2}\right)^2-q}$ berechnen. Zusammen mit $a$ einsetzen. Ohne Nullstellen gibt es diese Form nicht.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Wandle in die Normalform um. Ergänze dazu die Lücken, wenn nötig mit Vorzeichen.

a) Gegeben ist die Scheitelpunktform $h(x)=4(x-3)^2-30$.

$$\begin{aligned}
h(x) &= 4\,(x^2\;\luecke[15mm]\,x\;\luecke[15mm])-30 \\
&= \luecke[60mm]-30 \\
&= \luecke[60mm]
\end{aligned}$$

b) Gegeben ist die faktorisierte Form $k(x)=-0{,}5(x+6)(x-2)$.

$$\begin{aligned}
k(x) &= -0{,}5\,(x^2\;\luecke[15mm]\,x\;\luecke[15mm]\,x\;\luecke[15mm]) \\
&= -0{,}5\,(\luecke[50mm]) \\
&= \luecke[60mm]
\end{aligned}$$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Erst das Quadrat ausmultiplizieren, dann jeden Summanden in der Klammer mit $4$ multiplizieren:

$$\begin{aligned}
h(x) &= 4(x^2-6x+9)-30 \\
&= 4x^2-24x+36-30 \\
&= 4x^2-24x+6
\end{aligned}$$

b) Jeden Summanden der ersten Klammer mit jedem der zweiten multiplizieren:

$$\begin{aligned}
k(x) &= -0{,}5(x^2-2x+6x-12) \\
&= -0{,}5(x^2+4x-12) \\
&= -0{,}5x^2-2x+6
\end{aligned}$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="12" data-raum="3" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
Ausmultiplizieren und zusammenfassen:

$$\begin{aligned}
f(x) &= -0{,}75(x^2+8x+16)-8 \\
&= -0{,}75x^2-6x-12-8 \\
&= -0{,}75x^2-6x-20
\end{aligned}$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Gegeben ist $u(x)=-2x^2-20x-32$. Vervollständige die Rechnungen. Trage Vorzeichen mit ein, wo keines vorgegeben ist.

a) Scheitelpunktform und Scheitelpunkt:

$$\begin{aligned}
u(x) &= \luecke[15mm]\,(x^2+\luecke[15mm]\,x)-32 \\
&= \luecke[15mm]\,(x^2+\luecke[15mm]\,x+\luecke[15mm]-\luecke[15mm])-32 \\
&= \luecke[15mm]\,(x+\luecke[15mm])^2\;\luecke[15mm]\;-32 \\
&= \luecke[60mm]
\end{aligned}$$

$$S\big(\luecke[15mm] \mid \luecke[15mm]\big)$$

b) Faktorisierte Form:

- Normierte Gleichung: $\luecke[60mm]=0$
- pq-Formel:

    $$x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[15mm]-\luecke[15mm]}=\luecke[15mm]\pm\luecke[15mm]$$

    $$x_1=\luecke[15mm] \qquad x_2=\luecke[15mm]$$

- Ergebnis: $u(x)=\luecke[60mm]$

c) Kontrolle: Die Mitte zwischen $x_1$ und $x_2$ ist $\luecke[15mm]$. Vergleiche mit der Scheitelstelle.

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Aus $-2x^2-20x$ den Faktor $-2$ ausklammern und in der Klammer $5^2=25$ ergänzen:

$$\begin{aligned}
u(x) &= -2(x^2+10x)-32 \\
&= -2(x^2+10x+25-25)-32 \\
&= -2(x+5)^2+50-32 \\
&= -2(x+5)^2+18
\end{aligned}$$

Der Scheitelpunkt ist $S(-5 \mid 18)$. Beim Herausziehen aus der Klammer wird aus $-25$ der Summand $-2\cdot(-25)=50$.

b) Durch $-2$ teilen: $x^2+10x+16=0$

$$x_{1,2}=-5\pm\sqrt{25-16}=-5\pm 3$$

$x_1=-8$ und $x_2=-2$, also $u(x)=-2(x+8)(x+2)$.

c) Die Mitte zwischen $-8$ und $-2$ ist $-5$. Das ist die Scheitelstelle.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="17" data-raum="5,1" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
a) Quadratisch ergänzen:

$$\begin{aligned}
f(x) &= -3(x^2-8x)-51{,}5 \\
&= -3(x^2-8x+16-16)-51{,}5 \\
&= -3(x-4)^2+48-51{,}5 \\
&= -3(x-4)^2-3{,}5
\end{aligned}$$

Der Scheitelpunkt ist $S(4 \mid -3{,}5)$.

Mit der Abkürzung: $d=-\frac{24}{2\cdot(-3)}=4$ und $e=f(4)=-48+96-51{,}5=-3{,}5$

b) $f(x)=-3(x-4)^2-3{,}5$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="9" data-raum="5,1" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
a) $f(x)=0$ setzen und durch $-4$ teilen: $x^2+0{,}5x-3=0$ mit $p=0{,}5$ und $q=-3$

$$x_{1,2}=-0{,}25\pm\sqrt{0{,}0625+3}=-0{,}25\pm 1{,}75$$

$x_1=-2$ und $x_2=1{,}5$

b) $f(x)=-4(x-(-2))(x-1{,}5)=-4(x+2)(x-1{,}5)$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

Gegeben sind drei quadratische Funktionen in Normalform:

$$v_1(x)=0{,}5x^2+x+3 \qquad v_2(x)=3x^2-18x+27 \qquad v_3(x)=4x^2-8x-12$$

a) Berechne $d=-\frac{b}{2a}$ und den Funktionswert $e$ an der Stelle $d$. Gib die Scheitelpunktform an. Entscheide dann ohne weitere Rechnung, wie viele Nullstellen die Funktion hat.

<table>
<thead><tr><th style="width:18mm">Funktion</th><th style="width:36mm">$d$</th><th style="width:46mm">$e$</th><th style="width:46mm">Scheitelpunktform</th><th style="width:26mm">Anzahl der Nullstellen</th></tr></thead>
<tbody>
<tr style="height:16mm"><td>$v_1$</td><td></td><td></td><td></td><td></td></tr>
<tr style="height:16mm"><td>$v_2$</td><td></td><td></td><td></td><td></td></tr>
<tr style="height:16mm"><td>$v_3$</td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

b) Gib für jede der drei Funktionen die faktorisierte Form an, falls es sie gibt.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a)

| Funktion | $d$ | $e$ | Scheitelpunktform | Nullstellen |
|---|---|---|---|---|
| $v_1$ | $-\frac{1}{2\cdot 0{,}5}=-1$ | $0{,}5-1+3=2{,}5$ | $0{,}5(x+1)^2+2{,}5$ | keine |
| $v_2$ | $-\frac{-18}{2\cdot 3}=3$ | $27-54+27=0$ | $3(x-3)^2$ | eine |
| $v_3$ | $-\frac{-8}{2\cdot 4}=1$ | $4-8-12=-16$ | $4(x-1)^2-16$ | zwei |

Alle drei Parabeln sind nach oben geöffnet, der Scheitelpunkt ist der tiefste Punkt. Er liegt bei $v_1$ oberhalb der $x$-Achse, bei $v_2$ auf ihr und bei $v_3$ unterhalb.

b) Zu $v_1$ gibt es keine faktorisierte Form.

$v_2(x)=3(x-3)(x-3)=3(x-3)^2$. Hier stimmen beide Formen überein.

$v_3$: Die normierte Gleichung $x^2-2x-3=0$ ergibt $x_{1,2}=1\pm\sqrt{1+3}=1\pm 2$, also $x_1=-1$ und $x_2=3$. Damit ist $v_3(x)=4(x+1)(x-3)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 8</h3>

<div data-ab-training="13" data-raum="3" data-titel="Aufgabe 8">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
Ausmultiplizieren und zusammenfassen:

$$\begin{aligned}
f(x) &= 2(x^2-5{,}5x+3x-16{,}5) \\
&= 2(x^2-2{,}5x-16{,}5) \\
&= 2x^2-5x-33
\end{aligned}$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 9</h3>

<div data-ab-fehler data-raum="3,5,3" data-titel="Aufgabe 9" data-zusatz="Berechne $f(0)$ mit der Normalform. Warum kann der angegebene Punkt $S$ deshalb nicht der Scheitelpunkt sein?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 10</h3>

Für den Scheitelpunkt $S(d \mid e)$ einer quadratischen Funktion $f(x)=ax^2+bx+c$ gilt $d=-\frac{b}{2a}$.

Leite diese Formel her. Führe dazu die quadratische Ergänzung mit den Buchstaben $a$, $b$ und $c$ durch. Welche Formel für $e$ ergibt sich dabei?

<div class="ab-raum" style="--zeilen:9"></div>

<div class="ab-loesung" data-titel="Aufgabe 10" markdown="1">
In der Klammer steht vor $x$ die Zahl $\frac{b}{a}$, ihre Hälfte ist $\frac{b}{2a}$:

$$\begin{aligned}
f(x) &= a\left(x^2+\frac{b}{a}x\right)+c \\
&= a\left(x^2+\frac{b}{a}x+\left(\frac{b}{2a}\right)^2-\left(\frac{b}{2a}\right)^2\right)+c \\
&= a\left(x+\frac{b}{2a}\right)^2-a\cdot\frac{b^2}{4a^2}+c \\
&= a\left(x+\frac{b}{2a}\right)^2+c-\frac{b^2}{4a}
\end{aligned}$$

Der Vergleich mit $a(x-d)^2+e$ ergibt $d=-\frac{b}{2a}$ und $e=c-\frac{b^2}{4a}$.

Probe mit $f(x)=2x^2+12x+7$: $d=-\frac{12}{4}=-3$ und $e=7-\frac{144}{8}=-11$, und es ist $f(-3)=18-36+7=-11$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,5,8,9" data-titel="Abschlusscheck"></div>
</section>
