---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Nullstellen ohne pq-Formel bestimmen"
check_id: analysis__quadratische-funktionen__06
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/06-nullstellen-ohne-pq.html
---

<div class="ab-szenario" markdown="1">
Die **Nullstellen** einer Funktion $f$ sind die Lösungen der Gleichung $f(x)=0$. Bei quadratischen Funktionen liefert die pq-Formel sie immer, aber nur aus der normierten Form $x^2+px+q=0$. Für $f(x)=0{,}5(x+1)(x-4)$ müsste man also zuerst ausmultiplizieren, zusammenfassen und durch $0{,}5$ teilen. Dieser Umweg ist oft unnötig, wenn man den Term genau ansieht. Der Term von $f$ ist ein Produkt aus drei Faktoren: $0{,}5$, $x+1$ und $x-4$.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*(x+1)*(x-4)", "beschriftung_x":5.2, "beschriftung_seite":"links"}]'
   xmin=-3 xmax=7 ymin=-4 ymax=5
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Berechne für $f(x)=0{,}5(x+1)(x-4)$ die fehlenden Werte. Umkreise in jeder Spalte mit $f(x)=0$ den Wert des Faktors, der dort $0$ ist.

| $x$ | $-1$ | $0$ | $2$ | $4$ |
|---|---|---|---|---|
| $x+1$ | | | | |
| $x-4$ | | | | |
| $f(x)$ | | | | |
{: .ab-ausfuelltabelle}

b) Gib alle Zahlen $z$ an, die die Gleichung erfüllen. Setze einen Strich, wenn es keine gibt.

$$z^2=64:\ \luecke[25mm] \qquad z^2=0:\ \luecke[25mm] \qquad z^2=-4:\ \luecke[25mm]$$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) In der Spalte $x=-1$ ist der Faktor $x+1$ gleich $0$, in der Spalte $x=4$ der Faktor $x-4$.

| $x$ | $-1$ | $0$ | $2$ | $4$ |
|---|---|---|---|---|
| $x+1$ | $0$ | $1$ | $3$ | $5$ |
| $x-4$ | $-5$ | $-4$ | $-2$ | $0$ |
| $f(x)$ | $0$ | $-2$ | $-3$ | $0$ |

b) $z^2=64$: $-8$ und $8$. $z^2=0$: nur $0$. $z^2=-4$: keine Zahl, denn ein Quadrat ist nie negativ.
</div>
</section>

<div class="ab-info" markdown="1">
Ohne pq-Formel kommt man mit zwei Ideen aus:

- **Satz vom Nullprodukt:** Ein Produkt ist genau dann $0$, wenn mindestens einer seiner Faktoren $0$ ist. Ein Zahlenfaktor vor den Klammern wird nie $0$ und spielt deshalb keine Rolle.
- **Wurzelziehen:** Steht ein Quadrat allein auf einer Seite, entscheidet die Zahl auf der anderen Seite. Ist sie positiv, ergibt das Wurzelziehen zwei Werte, die sich nur im Vorzeichen unterscheiden. Bei $0$ gibt es nur einen Wert, bei einer negativen Zahl keinen.

Welche Idee passt, zeigt die Form des Terms. Günstig sind die **faktorisierte Form**, die **Scheitelpunktform** und eine Normalform $ax^2+bx+c$, in der ein Summand fehlt: das **$x$-Glied** $bx$ oder das **Absolutglied** $c$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

Zuerst $f(x)=0$ setzen. Dann die Form erkennen und den schnellsten Weg wählen:

| Form | schnellster Weg | Vorgehen |
|---|---|---|
| $a(x-x_1)(x-x_2)$ | Nullstellen ablesen | jeden Faktor mit $x$ gleich $0$ setzen |
| $ax^2+bx$ | $x$ ausklammern | danach wie bei der faktorisierten Form |
| $a(x-d)^2+e$ oder $ax^2+c$ | nach dem Quadrat auflösen | $e$ bzw. $c$ auf die andere Seite bringen, durch $a$ teilen, Wurzel ziehen |
| $ax^2+bx+c$ mit $b\neq 0$ und $c\neq 0$ | pq-Formel | normieren, $p$ und $q$ einsetzen |

Nullstellen, die nicht aufgehen, auf zwei Nachkommastellen runden.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Welcher Weg führt am schnellsten zu den Nullstellen? Kreuze an, ohne zu rechnen.

<table>
<thead><tr><th style="width:44mm">Funktion</th><th style="width:30mm; text-align:center">Nullstellen ablesen</th><th style="width:30mm; text-align:center">$x$ ausklammern</th><th style="width:38mm; text-align:center">nach dem Quadrat auflösen</th><th style="width:28mm; text-align:center">pq-Formel</th></tr></thead>
<tbody>
<tr><td>$f_1(x)=5-2x^2$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$f_2(x)=-3(x+8)(x-2)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$f_3(x)=4x-x^2$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$f_4(x)=x^2+4x-3$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$f_5(x)=(x+6)^2-10$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$f_6(x)=7x(x+1)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- $f_1$: nach dem Quadrat auflösen, denn das $x$-Glied fehlt. Die Reihenfolge der Summanden ist egal.
- $f_2$: Nullstellen ablesen, denn die faktorisierte Form liegt vor.
- $f_3$: $x$ ausklammern, denn das Absolutglied fehlt.
- $f_4$: pq-Formel, denn weder $x$-Glied noch Absolutglied fehlt.
- $f_5$: nach dem Quadrat auflösen, denn die Scheitelpunktform liegt vor.
- $f_6$: Nullstellen ablesen, denn $x$ ist schon ausgeklammert. Die Faktoren sind $7$, $x$ und $x+1$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Vervollständige die Rechnungen zu den Nullstellen.

a) $u(x)=5(4x+2)(x-8)$

Das Produkt ist $0$, wenn $\luecke[25mm]=0$ oder $\luecke[25mm]=0$ ist.

$$x_1=\luecke[20mm] \qquad x_2=\luecke[20mm]$$

b) $v(x)=-1{,}5x^2+9x$

$$-1{,}5x^2+9x=-1{,}5x\,(\luecke[25mm])=0$$

$$x_1=\luecke[20mm] \qquad x_2=\luecke[20mm]$$

c) $w(x)=-3(x+2)^2+15$ (auf zwei Nachkommastellen gerundet)

$$\begin{aligned}
-3(x+2)^2+15 &= 0 \\
-3(x+2)^2 &= \luecke[20mm] \\
(x+2)^2 &= \luecke[20mm] \\
x+2 &\approx \luecke[20mm] \quad\text{oder}\quad x+2\approx\luecke[20mm]
\end{aligned}$$

$$x_1\approx\luecke[20mm] \qquad x_2\approx\luecke[20mm]$$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $4x+2=0$ ergibt $4x=-2$, also $x_1=-0{,}5$. $x-8=0$ ergibt $x_2=8$.

b) $-1{,}5x^2+9x=-1{,}5x(x-6)=0$, also $x_1=0$ und $x_2=6$.

c) Nach dem Quadrat auflösen:

$$\begin{aligned}
-3(x+2)^2 &= -15 \\
(x+2)^2 &= 5 \\
x+2 &\approx -2{,}24 \quad\text{oder}\quad x+2\approx 2{,}24
\end{aligned}$$

$x_1\approx -4{,}24$ und $x_2\approx 0{,}24$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="15" data-raum="4,3,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="15" markdown="1">
a) $3x+5=0$ ergibt $x=-\frac{5}{3}\approx -1{,}67$, $x+2=0$ ergibt $x=-2$. In aufsteigender Reihenfolge: $x_1=-2$ und $x_2\approx -1{,}67$.

b) $4x^2+6x=4x(x+1{,}5)=0$, also $x_1=-1{,}5$ und $x_2=0$.

c) Nach dem Quadrat auflösen und Wurzel ziehen: $h$ steht in Scheitelpunktform.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="14" data-raum="5,4,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="14" markdown="1">
a) Nach dem Quadrat auflösen:

$$\begin{aligned}
3(x+4)^2 &= 6 \\
(x+4)^2 &= 2 \\
x+4 &\approx -1{,}41 \quad\text{oder}\quad x+4\approx 1{,}41
\end{aligned}$$

$x_1\approx -5{,}41$ und $x_2\approx -2{,}59$.

b) $3x^2=24$, also $x^2=8$. Damit ist $x_1\approx -2{,}83$ und $x_2\approx 2{,}83$.

c) pq-Formel: Weder $x$-Glied noch Absolutglied fehlt.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Gib zu jeder Zeile die Gleichung einer quadratischen Funktion an, die in der genannten Form steht und die genannten Nullstellen hat. Es gibt jeweils mehrere richtige Antworten.

<table>
<thead><tr><th style="width:62mm">Form</th><th style="width:44mm">Nullstellen</th><th style="width:66mm">Funktionsgleichung</th></tr></thead>
<tbody>
<tr style="height:11mm"><td>faktorisierte Form</td><td>$-4$ und $0{,}5$</td><td></td></tr>
<tr style="height:11mm"><td>Normalform ohne Absolutglied</td><td>$0$ und $9$</td><td></td></tr>
<tr style="height:11mm"><td>Scheitelpunktform</td><td>nur $6$</td><td></td></tr>
<tr style="height:11mm"><td>Normalform ohne $x$-Glied</td><td>keine</td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Beispiele; der ganze Term darf jeweils mit einer Zahl ungleich $0$ multipliziert werden:

- $f(x)=(x+4)(x-0{,}5)$
- $f(x)=x^2-9x$, denn $x(x-9)=x^2-9x$
- $f(x)=(x-6)^2$. In der Scheitelpunktform ist $e=0$.
- $f(x)=x^2+1$. Allgemein müssen in $ax^2+c$ die Zahlen $a$ und $c$ dasselbe Vorzeichen haben. Dann müsste $x^2$ negativ sein, und das ist nicht möglich.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,3,3" data-titel="Aufgabe 7" data-zusatz="Der Scheitelpunkt des Graphen von $f$ liegt bei $x=-4$. Warum kann $-8$ dann nicht die einzige Nullstelle sein?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Gegeben ist die Gleichung $(x-2)(x-5)=10$.

a) Jemand schließt daraus: „$x-2=10$ oder $x-5=10$.“ Erkläre, warum das falsch ist, obwohl links ein Produkt steht.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bestimme alle Lösungen der Gleichung. Forme sie zuerst so um, dass rechts $0$ steht.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Der Schluss vom Produkt auf die einzelnen Faktoren gelingt nur bei $0$. Ein Produkt kann $10$ sein, ohne dass ein Faktor $10$ ist, z. B. $2\cdot 5=10$. Probe: Für $x=12$ ist $(12-2)\cdot(12-5)=70$, nicht $10$.

b) Ausmultiplizieren und $10$ abziehen:

$$\begin{aligned}
x^2-7x+10 &= 10 \\
x^2-7x &= 0 \\
x(x-7) &= 0
\end{aligned}$$

$x_1=0$ und $x_2=7$. Probe: $(-2)\cdot(-5)=10$ und $5\cdot 2=10$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,7,8,9" data-titel="Abschlusscheck"></div>
</section>
