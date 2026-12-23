---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Schnittpunkte bei Parabeln berechnen"
check_id: analysis__quadratische-funktionen__08
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/08-schnittpunkte-quad.html
---

<div class="ab-szenario" markdown="1">
Der Graph einer linearen Funktion ist eine Gerade, der Graph einer quadratischen Funktion eine **Parabel**. Der Faktor vor $x^2$ heißt **Öffnungsfaktor** und bestimmt, in welche Richtung die Parabel geöffnet ist und wie breit sie ist. Zeichnet man zwei Graphen in dasselbe Koordinatensystem, können sie gemeinsame Punkte haben. Das Diagramm zeigt die Parabeln zu $f(x)=x^2-2x-2$ und $h(x)=-x^2+6x-10$ und die Gerade zu $g(x)=x+2$.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"x^2-2*x-2", "color":"#4363d8", "beschriftung_x":-1.7, "beschriftung_seite":"rechts"},{"name":"g(x)", "term":"x+2", "color":"#e6194b", "beschriftung_x":1, "beschriftung_seite":"links"},{"name":"h(x)", "term":"-x^2+6*x-10", "color":"#3cb44b", "beschriftung_x":4.6, "beschriftung_seite":"rechts"}]'
   xmin=-4 xmax=7 ymin=-6 ymax=8 xdtick=1 ydtick=1
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies alle gemeinsamen Punkte ab. Setze einen Strich, wenn es keine gibt.

| Graphen | $f$ und $g$ | $f$ und $h$ | $g$ und $h$ |
|---|---|---|---|
| gemeinsame Punkte | | | |
{: .ab-ausfuelltabelle}

b) Berechne die Funktionswerte an der Stelle $4$: $\quad f(4)=\luecke[20mm]\qquad g(4)=\luecke[20mm]$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Graphen | $f$ und $g$ | $f$ und $h$ | $g$ und $h$ |
|---|---|---|---|
| gemeinsame Punkte | $(-1 \mid 1)$ und $(4 \mid 6)$ | $(2 \mid -2)$ | – |

b) $f(4)=4^2-2\cdot 4-2=6$ und $g(4)=4+2=6$. Beide Werte stimmen überein, denn $(4 \mid 6)$ liegt auf beiden Graphen.
</div>
</section>

<div class="ab-info" markdown="1">
In einem Schnittpunkt haben beide Funktionen an derselben Stelle denselben Funktionswert. Seine $x$-Koordinate ist deshalb eine Lösung der Gleichung $f(x)=g(x)$. Ist eine Parabel beteiligt, führt das meist auf eine quadratische Gleichung. Aus ihrer normierten Form $x^2+px+q=0$ liefert die pq-Formel die Lösungen $x_{1,2}=-\frac{p}{2}\pm\sqrt{D}$ mit der **Diskriminante** $D=\left(\frac{p}{2}\right)^2-q$. An $D$ erkennst du auch, wie die Graphen zueinander liegen:

| Diskriminante | Schnittpunkte | Lage der Graphen |
|---|---|---|
| $D>0$ | zwei | Die Graphen schneiden sich zweimal. |
| $D=0$ | einer | Die Graphen berühren sich in einem **Berührpunkt**. |
| $D<0$ | keiner | Die Graphen haben keinen gemeinsamen Punkt. |

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ansatz:** Funktionsterme gleichsetzen.
2. **Umformen:** Alles auf die linke Seite bringen und zusammenfassen, sodass rechts $0$ steht.
3. **$x$-Werte:** Kommt $x^2$ noch vor, normieren und die pq-Formel anwenden. Schneller geht es, wenn ein Summand fehlt: ohne $x$-Glied die Wurzel ziehen, ohne Absolutglied (Summand ohne $x$) $x$ ausklammern. Fällt $x^2$ weg, die lineare Gleichung lösen.
4. **$y$-Werte:** Jeden $x$-Wert in eine der beiden Funktionsgleichungen einsetzen, am besten in die einfachere. Geht die Wurzel nicht auf, mit dem ungerundeten $x$-Wert rechnen und erst am Ende beide Koordinaten auf zwei Nachkommastellen runden.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gegeben sind die Parabeln zu $k(x)=-x^2-x+4$ und $m(x)=x^2+3x-2$. Vervollständige die Rechnung zu den Schnittpunkten.

- Gleichsetzen und auf eine Seite bringen

    $$\begin{aligned}
    -x^2-x+4 &= x^2+3x-2 \\
    \luecke[20mm]\,x^2\;\luecke[20mm]\,x\;\luecke[20mm] &= 0 \\
    x^2\;\luecke[20mm]\,x\;\luecke[20mm] &= 0
    \end{aligned}$$

- pq-Formel mit $p=\luecke[15mm]$, $q=\luecke[15mm]$

    $$x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[25mm]}=\luecke[15mm]\pm\luecke[15mm]$$

    $$x_1=\luecke[15mm], \qquad x_2=\luecke[15mm]$$

- $y$-Koordinaten mit $m$

    $$m(x_1)=\luecke[50mm]=\luecke[15mm]$$

    $$m(x_2)=\luecke[50mm]=\luecke[15mm]$$

- Ergebnis: $\quad S_1\big(\luecke[15mm] \mid \luecke[15mm]\big),\qquad S_2\big(\luecke[15mm] \mid \luecke[15mm]\big)$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Alle drei Summanden der rechten Seite nach links bringen, dann durch $-2$ teilen:

$$\begin{aligned}
-2x^2-4x+6 &= 0 \\
x^2+2x-3 &= 0
\end{aligned}$$

Mit $p=2$ und $q=-3$ ist $x_{1,2}=-1\pm\sqrt{1+3}=-1\pm 2$, also $x_1=-3$ und $x_2=1$.

$m(-3)=(-3)^2+3\cdot(-3)-2=9-9-2=-2$

$m(1)=1^2+3\cdot 1-2=1+3-2=2$

Die Schnittpunkte sind $S_1(-3 \mid -2)$ und $S_2(1 \mid 2)$. Probe: $k(-3)=-9+3+4=-2$ und $k(1)=-1-1+4=2$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="1" data-raum="8,0" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="1" markdown="1">
Gleichsetzen, auf eine Seite bringen und durch $-0{,}5$ teilen:

$$\begin{aligned}
-0{,}5x^2+2x+5 &= 4x+3 \\
-0{,}5x^2-2x+2 &= 0 \\
x^2+4x-4 &= 0
\end{aligned}$$

Mit $p=4$ und $q=-4$ ist $x_{1,2}=-2\pm\sqrt{4+4}=-2\pm\sqrt{8}$, also $x_1\approx -4{,}83$ und $x_2\approx 0{,}83$.

In $g$ eingesetzt: $g(x_1)\approx -16{,}31$ und $g(x_2)\approx 6{,}31$. Mit den gerundeten $x$-Werten erhält man $-16{,}32$ und $6{,}32$, auch das ist in Ordnung.

$S_1(-4{,}83 \mid -16{,}31)$ und $S_2(0{,}83 \mid 6{,}31)$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Wie viele Schnittpunkte hat die Parabel zu $u(x)=x^2-4x+5$ mit den anderen Graphen? Entscheide anhand der zusammengefassten Gleichung. Die Schnittpunkte selbst sind nicht gesucht.

<table>
<thead><tr><th style="width:40mm">zweite Funktion</th><th style="width:48mm">zusammengefasste Gleichung</th><th style="width:60mm">Begründung</th><th style="width:24mm">Anzahl</th></tr></thead>
<tbody>
<tr style="height:14mm"><td>$v_1(x)=2x-4$</td><td></td><td></td><td></td></tr>
<tr style="height:14mm"><td>$v_2(x)=-2x+5$</td><td></td><td></td><td></td></tr>
<tr style="height:14mm"><td>$v_3(x)=-x^2-4x+3$</td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">

| zweite Funktion | zusammengefasste Gleichung | Begründung | Anzahl |
|---|---|---|---|
| $v_1$ | $x^2-6x+9=0$ | $D=\left(\frac{-6}{2}\right)^2-9=0$ | einer (Berührpunkt) |
| $v_2$ | $x^2-2x=0$ | $x(x-2)=0$ hat die Lösungen $0$ und $2$ | zwei |
| $v_3$ | $2x^2+2=0$ | $x^2=-1$ ist nicht möglich | keiner |

Auch die Diskriminante führt zum Ziel: Bei $v_2$ ist $D=1$, bei $v_3$ nach dem Normieren zu $x^2+1=0$ ist $D=-1$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="4" data-raum="8,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
Gleichsetzen, auf eine Seite bringen und durch $-1{,}5$ teilen:

$$\begin{aligned}
-1{,}25x^2-7x-8{,}5 &= 0{,}25x^2+2x+5 \\
-1{,}5x^2-9x-13{,}5 &= 0 \\
x^2+6x+9 &= 0
\end{aligned}$$

Mit $p=6$ und $q=9$ ist $x_{1,2}=-3\pm\sqrt{9-9}=-3$. Die Parabeln berühren sich.

$g(-3)=0{,}25\cdot(-3)^2+2\cdot(-3)+5=2{,}25-6+5=1{,}25$

$S_1=S_2=(-3 \mid 1{,}25)$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Dargestellt sind Ausschnitte der Parabeln zu $r(x)=0{,}5x^2-3$ und $s(x)=0{,}5x^2-3x+3$.

{% include graph.html
   funktionen='[{"name":"r(x)", "term":"0.5*x^2-3", "color":"#4363d8", "beschriftung_x":-3.2, "beschriftung_seite":"rechts"},{"name":"s(x)", "term":"0.5*x^2-3*x+3", "color":"#e6194b", "beschriftung_x":6.2, "beschriftung_seite":"links"}]'
   xmin=-5 xmax=8 ymin=-4 ymax=6
%}

Jemand behauptet: „Die Parabeln schneiden sich noch ein zweites Mal, nur liegt dieser Punkt außerhalb des Ausschnitts.“

a) Prüfe die Behauptung mit einer Rechnung und gib alle Schnittpunkte an.

<div class="ab-raum" style="--zeilen:5"></div>

b) Woran erkennst du schon an den beiden Gleichungen, dass es höchstens einen Schnittpunkt gibt?

<div class="ab-raum" style="--zeilen:2"></div>

c) Gib die Gleichung einer Parabel mit demselben Öffnungsfaktor an, die den Graphen von $r$ nirgends schneidet.

<div class="ab-raum" style="--zeilen:1"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Beim Zusammenfassen fällt $x^2$ weg:

$$\begin{aligned}
0{,}5x^2-3 &= 0{,}5x^2-3x+3 \\
3x-6 &= 0 \\
x &= 2
\end{aligned}$$

Mit $r(2)=0{,}5\cdot 2^2-3=-1$ ist $S(2 \mid -1)$ der einzige Schnittpunkt. Die Behauptung ist falsch.

b) Beide Parabeln haben denselben Öffnungsfaktor $0{,}5$. Deshalb bleibt nach dem Gleichsetzen keine quadratische Gleichung übrig, sondern eine lineare. Sie hat hier höchstens eine Lösung.

c) Zum Beispiel $t(x)=0{,}5x^2+1$. Gleichsetzen führt auf $-3=1$, das ist nie erfüllt. Richtig ist jede Gleichung $t(x)=0{,}5x^2+c$ mit $c\neq -3$: Der Graph ist nur nach oben oder unten verschoben.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,6,3" data-titel="Aufgabe 7" data-zusatz="Beide $y$-Koordinaten wurden mit $g$ berechnet. Warum fällt der Fehler dabei nicht auf? Zeige mit einer kurzen Rechnung, dass $S_2$ kein Schnittpunkt ist."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

An den Stellen $1$ und $4$ schneidet die Parabel zu $f(x)=x^2+bx+c$ die Gerade zu $g(x)=2x+1$.

a) Bestimme $b$ und $c$.

<div class="ab-raum" style="--zeilen:5"></div>

b) Gib die Gleichung einer nach unten geöffneten Parabel an, die die Gerade in denselben beiden Punkten schneidet.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Die Gleichung $f(x)-g(x)=0$ hat die Lösungen $1$ und $4$, und vor $x^2$ steht der Faktor $1$. In faktorisierter Form ist also

$$f(x)-g(x)=(x-1)(x-4)=x^2-5x+4$$

Damit ist $f(x)=x^2-5x+4+2x+1=x^2-3x+5$, also $b=-3$ und $c=5$.

Anderer Weg: Die Schnittpunkte sind $(1 \mid 3)$ und $(4 \mid 9)$. Einsetzen in $f$ ergibt $1+b+c=3$ und $16+4b+c=9$ mit derselben Lösung.

b) Vor das Produkt einen negativen Faktor setzen, z. B. $-1$:

$$-(x-1)(x-4)+2x+1=-x^2+5x-4+2x+1=-x^2+7x-3$$

Probe: $-1+7-3=3$ und $-16+28-3=9$. Es gibt unendlich viele richtige Antworten.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,5,7,8" data-titel="Abschlusscheck"></div>
</section>
