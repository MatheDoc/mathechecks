---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Wertetabelle und Gleichung einer quadratischen Funktion"
check_id: analysis__quadratische-funktionen__04
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/04-wertetabelle-gleichung-quad.html
---

<div class="ab-szenario" markdown="1">
Eine **Wertetabelle** listet zu einigen $x$-Werten die Funktionswerte auf. Jede Spalte gehört zu einem Punkt des Graphen. Der Graph einer quadratischen Funktion ist eine **Parabel**. Ihr tiefster oder höchster Punkt ist der **Scheitelpunkt** $S$. Die senkrechte Gerade durch $S$ ist die **Symmetrieachse** der Parabel. Ein Beispiel ist $f(x)=0{,}5x^2-x-4$:

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|---|---|
| $f(x)$ | $0$ | $-2{,}5$ | $-4$ | $-4{,}5$ | $-4$ | $-2{,}5$ | $0$ |

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*x^2-x-4", "beschriftung_x":4.9, "beschriftung_seite":"links"}]'
   punkte='[{"x":-2,"y":0,"text":"(−2 | 0)"},{"x":-1,"y":-2.5,"text":"(−1 | −2,5)"},{"x":0,"y":-4,"text":"(0 | −4)"},{"x":1,"y":-4.5,"text":"S(1 | −4,5)","label":"S","label_seite":"unten"},{"x":2,"y":-4,"text":"(2 | −4)"},{"x":3,"y":-2.5,"text":"(3 | −2,5)"},{"x":4,"y":0,"text":"(4 | 0)"}]'
   xmin=-4 xmax=6 ymin=-6 ymax=4
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Der Graph schneidet die $y$-Achse bei $0$, dem ersten Funktionswert der Tabelle.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Funktion $f$ hat die Nullstellen $-2$ und $4$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Von Spalte zu Spalte ändert sich der Funktionswert immer um denselben Betrag.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>An den Stellen $-3$ und $5$ hat $f$ denselben Funktionswert.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Falsch: Auf der $y$-Achse ist $x=0$. In dieser Spalte steht $-4$. Der Wert $0$ in der ersten Spalte gehört zu $x=-2$.
2. Richtig: In den Spalten $x=-2$ und $x=4$ ist der Funktionswert $0$.
3. Falsch: Die Änderungen sind $-2{,}5$; $-1{,}5$; $-0{,}5$; $0{,}5$; $1{,}5$; $2{,}5$. Gleichmäßig ändern sich die Werte nur bei linearen Funktionen.
4. Richtig: Beide Stellen sind 4 Einheiten von $x=1$ entfernt. Wegen der Symmetrie sind die Funktionswerte gleich, nämlich $3{,}5$.
</div>
</section>

<div class="ab-info" markdown="1">
Mit der Gleichung lässt sich zu jedem $x$ der Funktionswert berechnen. Umgekehrt reicht eine Tabelle aus, um die Gleichung zu finden, wenn sie den Scheitelpunkt oder beide Nullstellen zeigt. Davon hängt ab, welche Form der Gleichung passt.

| Die Tabelle zeigt | passende Form | Gleichung |
|---|---|---|
| Scheitelpunkt $S(d \mid e)$ | **Scheitelpunktform** | $f(x)=a(x-d)^2+e$ |
| Nullstellen $x_1$ und $x_2$ | **faktorisierte Form** | $f(x)=a(x-x_1)(x-x_2)$ |

Es fehlt dann nur noch der **Öffnungsfaktor** $a$. An der Stelle $d+1$, eine Einheit rechts vom Scheitelpunkt, ist $(x-d)^2=1$ und damit $f(d+1)=a+e$. Vom Funktionswert $e$ im Scheitelpunkt bis dorthin beträgt die Änderung also genau $a$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

**Von der Gleichung zur Tabelle:** jeden $x$-Wert einsetzen, negative Zahlen in Klammern. Es gilt Potenz vor Punkt vor Strich, eine Klammer wie $(x-d)$ wird zuerst berechnet.

**Von der Tabelle zur Gleichung:**

1. **Merkmal suchen:** Nullstellen sind Spalten mit dem Funktionswert $0$. Der Scheitelpunkt liegt in der Mitte zwischen zwei gleichen Funktionswerten.
2. **Ansatz aufstellen:** Scheitelpunkt oder Nullstellen in die passende Form einsetzen.
3. **$a$ bestimmen:** mit dem Scheitelpunkt $a=f(d+1)-e$. Mit Nullstellen, oder wenn die Spalte $x=d+1$ fehlt, ein weiteres Wertepaar in den Ansatz einsetzen und nach $a$ auflösen.
4. **Kontrolle:** ein noch nicht benutztes Wertepaar einsetzen.

**Fehlende Werte** ohne Rechnung: Im gleichen Abstand auf der anderen Seite des Scheitelpunkts steht derselbe Wert.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gegeben ist $h(x)=-2x^2-4x+3$. Vervollständige die Rechnung und die Wertetabelle.

$$
\begin{align*}
h(-3)&=-2\cdot(\luecke[15mm])^2-4\cdot(\luecke[15mm])+3=\luecke[15mm]+\luecke[15mm]+3=\luecke[15mm]\\
h(-2)&=\luecke[85mm]\\
&=\luecke[35mm]=\luecke[15mm]\\
h(-1)&=\luecke[85mm]\\
&=\luecke[35mm]=\luecke[15mm]\\
h(0)&=\luecke[15mm]
\end{align*}
$$

Die Werte an den Stellen $-2$ und $0$ sind gleich. Der Scheitelpunkt liegt deshalb bei $x=\luecke[15mm]$. Ohne weitere Rechnung folgt $h(1)=h(\luecke[15mm])=\luecke[15mm]$.

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ |
|---|---|---|---|---|---|
| $h(x)$ | | | | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Einsetzen:

$$\begin{aligned}
h(-3) &= -2\cdot(-3)^2-4\cdot(-3)+3 = -18+12+3 = -3 \\
h(-2) &= -2\cdot(-2)^2-4\cdot(-2)+3 = -8+8+3 = 3 \\
h(-1) &= -2\cdot(-1)^2-4\cdot(-1)+3 = -2+4+3 = 5 \\
h(0) &= 3
\end{aligned}$$

Der Scheitelpunkt liegt in der Mitte zwischen $-2$ und $0$, bei $x=-1$. Die Stellen $1$ und $-3$ sind gleich weit davon entfernt, also ist $h(1)=h(-3)=-3$.

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ |
|---|---|---|---|---|---|
| $h(x)$ | $-3$ | $3$ | $5$ | $3$ | $-3$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="2" data-raum="4" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="2" markdown="1">
Einsetzen, zuerst die Klammer ausrechnen:

$$\begin{aligned}
f(-3) &= -0{,}5\cdot(-4)^2-1 = -8-1 = -9 \\
f(-2) &= -0{,}5\cdot(-3)^2-1 = -4{,}5-1 = -5{,}5 \\
f(-1) &= -0{,}5\cdot(-2)^2-1 = -2-1 = -3 \\
f(1) &= -0{,}5\cdot 0^2-1 = -1
\end{aligned}$$

Zur Kontrolle: Der Scheitelpunkt ist $S(1 \mid -1)$, und die Werte bei $0$ und $2$ sind gleich.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="8" data-raum="0,0,3" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="8" markdown="1">
Fehlender Wert: $x=5$ liegt 3 Einheiten rechts vom Scheitelpunkt, $x=-1$ ebenso weit links: $f(5)=f(-1)=-3{,}25$.

a) Die Werte sind symmetrisch zur Spalte $x=2$: $S(2 \mid -1)$.

b) $a=f(3)-(-1)=-1{,}25+1=-0{,}25$, also $f(x)=-0{,}25(x-2)^2-1$. Kontrolle: $f(0)=-0{,}25\cdot(-2)^2-1=-2$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Die Wertetabelle gehört zu einer quadratischen Funktion $p$. Bestimme ihre Gleichung und ergänze dazu die Lücken.

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|---|
| $p(x)$ | $3$ | $0$ | $-2$ | $-3$ | $-3$ | $-2$ | $0$ |

- Merkmal: Der Scheitelpunkt steht nicht in der Tabelle, denn er liegt bei $x=\luecke[15mm]$. Ablesbar sind die Nullstellen $x_1=\luecke[15mm]$ und $x_2=\luecke[15mm]$.
- Ansatz: $p(x)=a(\luecke[20mm])(\luecke[20mm])$
- Öffnungsfaktor: Wertepaar $(0 \mid \luecke[15mm])$ einsetzen

$$\begin{aligned}
a\cdot\luecke[15mm]\cdot\luecke[15mm] &= \luecke[15mm] \\
a &= \luecke[15mm]
\end{aligned}$$

- Gleichung: $p(x)=\luecke[60mm]$
- Kontrolle mit $x=-3$: $\ p(-3)=\luecke[60mm]=\luecke[15mm]$

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
Merkmal: Die gleichen Werte bei $0$ und $1$ zeigen, dass der Scheitelpunkt bei $x=0{,}5$ liegt. Die Nullstellen sind $x_1=-2$ und $x_2=3$, der Ansatz ist $p(x)=a(x+2)(x-3)$.

Öffnungsfaktor mit $(0 \mid -3)$:

$$\begin{aligned}
a\cdot 2\cdot(-3) &= -3 \\
a &= 0{,}5
\end{aligned}$$

Gleichung: $p(x)=0{,}5(x+2)(x-3)$

Kontrolle: $p(-3)=0{,}5\cdot(-1)\cdot(-6)=3$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="3" data-raum="0,4" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
a) In den Spalten $x=-3$ und $x=0$ ist der Funktionswert $0$: $x_1=-3$ und $x_2=0$.

b) Ansatz $f(x)=a(x+3)\cdot x$. Wertepaar $(1 \mid -6)$ einsetzen:

$$\begin{aligned}
a\cdot(1+3)\cdot 1 &= -6 \\
4a &= -6 \\
a &= -1{,}5
\end{aligned}$$

$f(x)=-1{,}5(x-(-3))(x-0)=-1{,}5x(x+3)$

Kontrolle: $f(2)=-1{,}5\cdot 2\cdot 5=-15$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

Die Wertetabelle gehört zu einer quadratischen Funktion $v$. Bestimme ihre Gleichung. Achte auf die Schrittweite der $x$-Werte.

| $x$ | $0$ | $2$ | $4$ | $6$ | $8$ |
|---|---|---|---|---|---|
| $v(x)$ | $5$ | $-1$ | $-3$ | $-1$ | $5$ |

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Die Werte sind symmetrisch zur Spalte $x=4$, also ist $S(4 \mid -3)$ und $v(x)=a(x-4)^2-3$. Die Tabelle hat die Schrittweite 2, die Spalte $x=5$ fehlt. Wertepaar $(6 \mid -1)$ einsetzen:

$$\begin{aligned}
a\cdot(6-4)^2-3 &= -1 \\
4a &= 2 \\
a &= 0{,}5
\end{aligned}$$

$v(x)=0{,}5(x-4)^2-3$

Kontrolle: $v(8)=0{,}5\cdot 4^2-3=5$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 8</h3>

Die Wertetabellen gehören zu zwei quadratischen Funktionen $u$ und $w$.

| $x$ | $-7$ | $-6$ | $-5$ | $-4$ | $-3$ | $-2$ | $-1$ |
|---|---|---|---|---|---|---|---|
| $u(x)$ | $-6$ | $0$ | $4$ | $6$ | $6$ | $4$ | $0$ |

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ |
|---|---|---|---|---|---|
| $w(x)$ | $0$ | $4{,}5$ | $6$ | $4{,}5$ | $0$ |

a) Welche Ansätze kannst du direkt aus der Tabelle aufstellen? Trage sie mit $a$ ein. Setze einen Strich, wenn das nicht geht.

<table>
<thead><tr><th style="width:24mm">Funktion</th><th style="width:74mm">Scheitelpunktform</th><th style="width:74mm">faktorisierte Form</th></tr></thead>
<tbody>
<tr style="height:11mm"><td>$u$</td><td></td><td></td></tr>
<tr style="height:11mm"><td>$w$</td><td></td><td></td></tr>
</tbody>
</table>

b) Bestimme den Öffnungsfaktor von $w$.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Ansätze:

- $u$: nur die faktorisierte Form $u(x)=a(x+6)(x+1)$. Der Scheitelpunkt steht nicht in der Tabelle, er liegt bei $x=-3{,}5$.
- $w$: $w(x)=a(x+1)^2+6$ und $w(x)=a(x+3)(x-1)$. Die Tabelle zeigt den Scheitelpunkt und beide Nullstellen.

b) $a=w(0)-6=4{,}5-6=-1{,}5$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 9</h3>

<div data-ab-fehler data-raum="2,3,2" data-titel="Aufgabe 9" data-zusatz="Woran erkennt man an der fertigen Tabelle ohne Nachrechnen, dass sie nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 10</h3>

Die Wertetabelle gehört zu einer quadratischen Funktion $q$. Sie zeigt weder den Scheitelpunkt noch eine Nullstelle.

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| $q(x)$ | $2$ | $-2$ | $-2$ | $2$ | $10$ |

a) An welcher Stelle liegt der Scheitelpunkt? Schreibe den Ansatz in Scheitelpunktform mit den Unbekannten $a$ und $e$ auf.

<div class="ab-raum" style="--zeilen:2"></div>

b) Setze zwei Wertepaare ein, bestimme $a$ und $e$ und gib die Gleichung von $q$ an.

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 10" markdown="1">
a) $q(1)=q(2)$, der Scheitelpunkt liegt also in der Mitte bei $x=1{,}5$. Ansatz: $q(x)=a(x-1{,}5)^2+e$.

b) $(2 \mid -2)$ und $(3 \mid 2)$ einsetzen:

$$\begin{aligned}
0{,}25a+e &= -2 \\
2{,}25a+e &= 2
\end{aligned}$$

Die erste Gleichung von der zweiten abziehen: $2a=4$, also $a=2$. Einsetzen in die erste Gleichung: $0{,}5+e=-2$, also $e=-2{,}5$.

$q(x)=2(x-1{,}5)^2-2{,}5$

Kontrolle: $q(4)=2\cdot 2{,}5^2-2{,}5=12{,}5-2{,}5=10$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="3,5,7,8,9" data-titel="Abschlusscheck"></div>
</section>
