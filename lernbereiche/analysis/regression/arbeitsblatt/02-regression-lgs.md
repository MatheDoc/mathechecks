---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Regressionsfunktionen über ein LGS bestimmen"
check_id: analysis__regression__02
gebiet: analysis
lernbereich: regression
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/regression/arbeitsblatt/02-regression-lgs.html
---

<div class="ab-szenario" markdown="1">
Bei einer **Regression** wird zu gegebenen Datenpunkten $(x_i \mid y_i)$ eine Funktion $f$ gesucht, deren Graph möglichst gut zu den Punkten passt. Wie gut sie passt, zeigen die **Abweichungen** $y_i-f(x_i)$, also gegebener $y$-Wert minus Funktionswert. Sie werden quadriert und addiert. Die beste Funktion ist die mit der kleinsten **Summe der quadrierten Abweichungen** $S$ (**Methode der kleinsten Quadrate**). Das Diagramm zeigt die Datenpunkte $(0 \mid 2)$, $(1 \mid 1)$ und $(2 \mid 6)$, die nach Augenmaß gezeichnete Gerade zu $g(x)=x+2$ und die Abweichungen als senkrechte Strecken.

{% include graph.html
   funktionen='[{"name":"g(x)", "term":"x+2", "color":"#4363d8", "beschriftung_x":2.6, "beschriftung_seite":"rechts_unten"}]'
   punkte='[{"x":0,"y":2,"text":"(0 | 2)","label":"(0 | 2)","label_seite":"links"},{"x":1,"y":1,"text":"(1 | 1)","label":"(1 | 1)","label_seite":"rechts"},{"x":2,"y":6,"text":"(2 | 6)","label":"(2 | 6)","label_seite":"links"}]'
   steigungsdreiecke='[{"x":1,"y":3,"dx":0,"dy":-2,"dxLabel":"","dyLabel":""},{"x":2,"y":4,"dx":0,"dy":2,"dxLabel":"","dyLabel":""}]'
   xmin=-1 xmax=4 ymin=0 ymax=7 xdtick=1 ydtick=1
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Ergänze die Werte für die Gerade zu $g(x)=x+2$.

| Datenpunkt | $(0 \mid 2)$ | $(1 \mid 1)$ | $(2 \mid 6)$ |
|---|---|---|---|
| Funktionswert $g(x_i)$ | | | |
| Abweichung $y_i-g(x_i)$ | | | |
| quadrierte Abweichung | | | |
{: .ab-ausfuelltabelle}

Summe der quadrierten Abweichungen: $\quad S=\luecke[20mm]$

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Ist die Summe der Abweichungen null, liegen alle Punkte auf der Geraden.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Eine Gerade mit $S=7$ passt besser zu den drei Punkten als die Gerade zu $g$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Datenpunkt | $(0 \mid 2)$ | $(1 \mid 1)$ | $(2 \mid 6)$ |
|---|---|---|---|
| Funktionswert $g(x_i)$ | $2$ | $3$ | $4$ |
| Abweichung $y_i-g(x_i)$ | $0$ | $-2$ | $2$ |
| quadrierte Abweichung | $0$ | $4$ | $4$ |

$S=0+4+4=8$

b)

1. Falsch: Positive und negative Abweichungen können sich aufheben. Bei $g$ ist $0+(-2)+2=0$, aber nur ein Punkt liegt auf der Geraden.
2. Richtig: $7<8$, je kleiner $S$, desto besser passt die Gerade.
</div>
</section>

<div class="ab-info" markdown="1">
Die beste Gerade lässt sich berechnen. Ihre Gleichung $f(x)=mx+b$ enthält zwei unbekannte Koeffizienten, und $S$ hängt nur von diesen beiden ab, denn die Datenpunkte sind feste Zahlen. Gesucht ist das Minimum von $S(m,b)$. Dazu bleibt immer **nur ein Koeffizient variabel, der andere wird festgehalten**, also wie eine Zahl behandelt, deren Wert noch offen ist. So entsteht eine Funktion mit einer Variablen, die man ableiten kann. Der festgehaltene Koeffizient steht im Index:

- $S'_b(m)$ ist die Ableitung nach $m$, dabei ist $b$ fest.
- $S'_m(b)$ ist die Ableitung nach $b$, dabei ist $m$ fest.

Solche Ableitungen heißen **partielle Ableitungen**. Am Minimum sind beide null. Die Koeffizienten stehen im Ansatz nur in der ersten Potenz, deshalb entsteht dabei immer ein **lineares Gleichungssystem** (kurz LGS), auch bei Parabeln und Funktionen dritten Grades.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gesucht ist die Regressionsgerade $f(x)=mx+b$ zu den Datenpunkten $(0 \mid 2)$, $(1 \mid 1)$ und $(2 \mid 6)$.

a) Vervollständige die Summe der quadrierten Abweichungen.

$$S(m,b)=\bigl(2-(m\cdot 0+b)\bigr)^2+\bigl(\luecke[38mm]\bigr)^2+\bigl(\luecke[38mm]\bigr)^2$$

b) Zuerst wird $b=2$ festgehalten. Zusammengefasst ist dann $S(m,2)=5m^2-14m+17$. Für welches $m$ ist diese Summe am kleinsten, und wie groß ist sie dann?

<div class="ab-raum" style="--zeilen:3"></div>

c) Ob $b=2$ die beste Wahl ist, steht nicht fest. Jetzt wird $b$ festgehalten, ohne einen Wert einzusetzen, danach ebenso $m$. Vervollständige die beiden Bedingungen. Leite dazu $S(m,b)$ ab, auch mit dem Taschenrechner.

$$
\begin{align*}
S'_b(m)&=10m+\luecke[15mm]\,b-26=0\\
S'_m(b)&=\luecke[15mm]\,m+\luecke[15mm]\,b-\luecke[15mm]=0
\end{align*}
$$

d) Löse das LGS mit dem Taschenrechner und gib die Regressionsgerade an.

$$m=\luecke[15mm], \qquad b=\luecke[15mm], \qquad f(x)=\luecke[40mm]$$

e) Berechne $S$ für die Regressionsgerade und vergleiche mit b).

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $S(m,b)=\bigl(2-(m\cdot 0+b)\bigr)^2+\bigl(1-(m\cdot 1+b)\bigr)^2+\bigl(6-(m\cdot 2+b)\bigr)^2$

b) Die Ableitung nach $m$ ist $10m-14$. Aus $10m-14=0$ folgt $m=1{,}4$. Die Summe beträgt dann $5\cdot 1{,}4^2-14\cdot 1{,}4+17=7{,}2$.

c)

$$
\begin{align*}
S'_b(m)&=10m+6b-26=0\\
S'_m(b)&=6m+6b-18=0
\end{align*}
$$

Für $b=2$ wird aus der ersten Gleichung wieder $10m-14=0$ wie in b).

d) $m=2$, $b=1$, also $f(x)=2x+1$.

e) Die Funktionswerte sind $f(0)=1$, $f(1)=3$ und $f(2)=5$, also $S=1^2+(-2)^2+1^2=6$. Das ist weniger als $7{,}2$: Mit $b=2$ war die beste Gerade nicht zu erreichen.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ansatz:** Funktionsart mit unbekannten Koeffizienten notieren.
2. **Summe $S$ aufstellen:** je Datenpunkt ein Summand, der ganze Funktionsterm steht in Klammern.
3. **Bedingungen:** für jeden Koeffizienten eine partielle Ableitung bilden und gleich null setzen.
4. **LGS lösen:** mit dem Taschenrechner, dann die Funktionsgleichung angeben.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Für drei Regressionen wird jeweils die Summe $S$ der quadrierten Abweichungen aufgestellt und minimiert. Fülle die Tabelle aus.

<table>
<thead><tr><th style="width:36mm">Regression</th><th style="width:48mm">Ansatz</th><th style="width:24mm">Anzahl Summanden in $S$</th><th style="width:66mm">Bedingungen (als Gleichungen)</th></tr></thead>
<tbody>
<tr style="height:14mm"><td>linear, 8 Datenpunkte</td><td>$f(x)=mx+b$</td><td></td><td></td></tr>
<tr style="height:25mm"><td>quadratisch, 6 Datenpunkte</td><td></td><td></td><td></td></tr>
<tr style="height:34mm"><td>kubisch (dritten Grades), 5 Datenpunkte</td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">

| Regression | Ansatz | Summanden | Bedingungen |
|---|---|---|---|
| linear | $f(x)=mx+b$ | $8$ | $S'\_b(m)=0$, $S'\_m(b)=0$ |
| quadratisch | $f(x)=ax^2+bx+c$ | $6$ | $S'\_{b,c}(a)=0$, $S'\_{a,c}(b)=0$, $S'\_{a,b}(c)=0$ |
| kubisch | $f(x)=ax^3+bx^2+cx+d$ | $5$ | $S'\_{b,c,d}(a)=0$, $S'\_{a,c,d}(b)=0$, $S'\_{a,b,d}(c)=0$, $S'\_{a,b,c}(d)=0$ |

Die Anzahl der Datenpunkte bestimmt die Summanden, die Anzahl der Koeffizienten bestimmt die Bedingungen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="3" data-raum="6" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
$$
\begin{align*}
S(m,b)=\;&\bigl(3{,}5-(m\cdot 0+b)\bigr)^2+\bigl(9-(m\cdot 2+b)\bigr)^2\\
+\;&\bigl(11{,}5-(m\cdot 4+b)\bigr)^2
\end{align*}
$$

$$
\begin{align*}
S'_b(m)&=40m+12b-128=0\\
S'_m(b)&=12m+6b-48=0
\end{align*}
$$

$m=2$ und $b=4$, also $f(x)=2x+4$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Gesucht ist die quadratische Regressionsfunktion $f(x)=ax^2+bx+c$ zu den Datenpunkten $(-1 \mid 7{,}5)$, $(0 \mid 2{,}5)$, $(1 \mid -1{,}5)$ und $(2 \mid 5{,}5)$. Vervollständige die Rechnung.

- Summe der quadrierten Abweichungen

    $$
    \begin{align*}
    S(a,b,c)=\;&\bigl(7{,}5-(a\cdot(-1)^2+b\cdot(-1)+c)\bigr)^2+\bigl(\luecke[58mm]\bigr)^2\\
    +\;&\bigl(\luecke[58mm]\bigr)^2+\bigl(\luecke[58mm]\bigr)^2
    \end{align*}
    $$

- Bedingungen und LGS

    $$
    \begin{align*}
    S'_{b,c}(a)&=36a+\luecke[15mm]\,b+12c-\luecke[15mm]=0\\
    \luecke[20mm]&=16a+\luecke[15mm]\,b+4c-4=0\\
    \luecke[20mm]&=\luecke[15mm]\,a+4b+\luecke[15mm]\,c-28=0
    \end{align*}
    $$

- Lösung: $\;a=\luecke[15mm],\;\; b=\luecke[15mm],\;\; c=\luecke[15mm],\;\; f(x)=\luecke[50mm]$

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
$$
\begin{align*}
S(a,b,c)=\;&\bigl(7{,}5-(a\cdot(-1)^2+b\cdot(-1)+c)\bigr)^2+\bigl(2{,}5-(a\cdot 0^2+b\cdot 0+c)\bigr)^2\\
+\;&\bigl(-1{,}5-(a\cdot 1^2+b\cdot 1+c)\bigr)^2+\bigl(5{,}5-(a\cdot 2^2+b\cdot 2+c)\bigr)^2
\end{align*}
$$

$$
\begin{align*}
S'_{b,c}(a)&=36a+16b+12c-56=0\\
S'_{a,c}(b)&=16a+12b+4c-4=0\\
S'_{a,b}(c)&=12a+4b+8c-28=0
\end{align*}
$$

$a=3$, $b=-4$, $c=1$, also $f(x)=3x^2-4x+1$.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="6" data-raum="8" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
$$
\begin{align*}
S(a,b,c)=\;&\bigl(-0{,}5-(a\cdot 1^2+b\cdot 1+c)\bigr)^2+\bigl(-9{,}5-(a\cdot 2^2+b\cdot 2+c)\bigr)^2\\
+\;&\bigl(-15{,}5-(a\cdot 3^2+b\cdot 3+c)\bigr)^2+\bigl(-28{,}5-(a\cdot 4^2+b\cdot 4+c)\bigr)^2
\end{align*}
$$

$$
\begin{align*}
S'_{b,c}(a)&=708a+200b+60c+1\,268=0\\
S'_{a,c}(b)&=200a+60b+20c+360=0\\
S'_{a,b}(c)&=60a+20b+8c+108=0
\end{align*}
$$

$a=-1$, $b=-4$ und $c=4$, also $f(x)=-x^2-4x+4$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass die berechnete Gerade nicht zu den Datenpunkten passt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Gesucht ist die kubische Regressionsfunktion zu $(-1 \mid 1)$, $(0 \mid 3)$, $(1 \mid 1)$ und $(2 \mid 1)$.

a) Setze die vier Punkte in $f(x)=ax^3+bx^2+cx+d$ ein, löse das LGS mit dem Taschenrechner und gib $f(x)$ an.

<div class="ab-raum" style="--zeilen:5"></div>

b) Wie groß ist hier die Summe $S$ der quadrierten Abweichungen? Begründe damit, warum partielle Ableitungen nicht nötig waren.

<div class="ab-raum" style="--zeilen:3"></div>

c) Für dieselben vier Punkte wird jetzt eine quadratische Regressionsfunktion $f(x)=ax^2+bx+c$ gesucht. Zeige, dass Einsetzen der Punkte hier nicht zum Ziel führt.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a)

$$
\begin{alignat*}{3}
&f(-1)=1 \;&\Rightarrow\;&\; -a+b-c+d=1\\
&f(0)=3 \;&\Rightarrow\;&\; d=3\\
&f(1)=1 \;&\Rightarrow\;&\; a+b+c+d=1\\
&f(2)=1 \;&\Rightarrow\;&\; 8a+4b+2c+d=1
\end{alignat*}
$$

$a=1$, $b=-2$, $c=-1$, $d=3$, also $f(x)=x^3-2x^2-x+3$.

b) Der Graph verläuft durch alle vier Punkte, jede Abweichung ist null und damit auch $S=0$. Als Summe von Quadraten kann $S$ nicht negativ werden, kleiner als null geht es also nicht. Die Funktion ist deshalb schon die mit der kleinsten Summe, ein Minimum muss nicht mehr gesucht werden.

c) Einsetzen liefert vier Gleichungen für nur drei Unbekannte:

$$a-b+c=1, \qquad c=3, \qquad a+b+c=1, \qquad 4a+2b+c=1$$

Aus den ersten drei folgt $a=-2$, $b=0$ und $c=3$. Damit ist $4a+2b+c=-5$, nicht $1$. Das LGS hat keine Lösung, keine Parabel verläuft durch alle vier Punkte. Hier braucht man die partiellen Ableitungen von $S$.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="4,6,7,8,9" data-titel="Abschlusscheck"></div>
</section>
